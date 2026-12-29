import {planSizeUpdates} from './grades-automaticas.mjs'
import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {catalogFile, readSite, digest, productId, validateProducts, latestBatches, writeProducts, assertRuntimeUnchanged} from './model.mjs'
import {readVerifiedCatalog} from './diagnostico.mjs'
import {requestBytes, inspectImage, validateImageFiles} from './imagens.mjs'
import {planUpdate, assertStableReadings} from './atualizador.mjs'
import {reconcileCatalog, applyReconciliation} from './reconciliacao.mjs'
import {buildSourceIdentities,validateSourceIdentities} from './identidades.mjs'
import {assertQuarantinePreserved} from './quarentena.mjs'

/** Lançamentos e reconciliação formam uma única transação, validada antes da escrita. */
export async function executeReconciledUpdate({root,dryRun=false,fetchImpl=fetch,renderSource,now=new Date(),onReport=()=>{},automaticArchive=false,recordObservations=false}) {
    const sourcePath=path.join(root,catalogFile(root)),historyPath=path.join(root,'data/catalog-history.json')
    const source=await fs.readFile(sourcePath,'utf8'),historyText=await fs.readFile(historyPath,'utf8')
    const site=readSite(source),products=site.products,history=JSON.parse(historyText)
    const initial=validateProducts(products,history)
    if(history.sourceIdentities)validateSourceIdentities(history.sourceIdentities,products)
    execFileSync(process.execPath,['--check',path.join(root,'script.js')],{cwd:root})
    await validateImageFiles(root,products,history)
    let readings,reconciliation,result
    const reconcile=(nextProducts,nextHistory)=>reconcileCatalog({products:nextProducts,history:nextHistory,
        first:readings.first,second:readings.second,firstRead:readings.cycles[0].proof,secondRead:readings.cycles[1].proof,
        now,allowArchive:automaticArchive&&history.reconciliation?.automaticArchivingEnabled===true,allowRestore:true})
    const baseReport=()=>({decision:'revisao_manual',changed:false,dryRun,data:now.toISOString(),anterior:products.length,novos:0,novosLotes:0,
        variantesNovas:0,reutilizados:0,restaurados:0,arquivados:0,nomes:[],nomesRestaurados:[],nomesArquivados:[],lote:null,...initial,
        ocorrenciasFonte:readings?.first.items.length??null,leiturasFonte:readings?.cycles.length??0,
        lotesNovidades:latestBatches(history).slice(-1).map(batch=>({id:batch.id,nome:batch.label})),
        fonteProblemas:(readings?.first.errors||[]).map(error=>({code:error.code,blockId:error.blockId??error.sourceKey??null})),
        reconciliacao:reconciliation,commitNecessario:false})
    try {
        // Mesmo uma fonte parcial gera diagnóstico, mas jamais autoriza uma transação.
        readings=await readVerifiedCatalog({root,fetchImpl,renderSource,allowPartial:true,fingerprintImages:true})
        reconciliation=reconcile(products,history)
        assertStableReadings(readings.first,readings.second)
        assert.equal(reconciliation.safety.reasons.length,0,'Fonte não validada contra o histórico anterior: '+reconciliation.safety.reasons.join(', '))
        result=await planUpdate({products,history,parsed:readings.first,now,quarantine:reconciliation.safety.quarantine,restorable:reconciliation.safety.safeToRestore?reconciliation.restoreCandidates:[],loadImage:async url=>{
            const item=readings.first.items.find(item=>item.imageUrl===url)
            const bytes=readings.cycles[0].rendered.imageBytes?.get(item?.sourceKey) || (await requestBytes(url,{fetchImpl})).bytes
            return {bytes,metadata:await inspectImage(bytes)}
        }})
        for(const addition of result.additions){
            const item=readings.second.items[addition.group[0].sourceOrder]
            assert.equal(item?.imageSha256,addition.evidence.imageSha256,'Imagem de lançamento mudou entre as leituras.')
        }
        if(history.sourceIdentities){
            result.history=structuredClone(result.history)
            result.history.sourceIdentities=buildSourceIdentities({products:result.products,history:result.history,previous:history.sourceIdentities,
                confirmedAt:now.toISOString(),runId:readings.cycles[0].proof.id,newProductIds:result.additions.map(addition=>productId(addition.product,result.products))})
            const blocked=new Set(reconciliation.safety.quarantine.productIds)
            for(const key of ['identities','archivedIdentities','consolidatedIdentities'])if(result.history.sourceIdentities[key])result.history.sourceIdentities[key]=result.history.sourceIdentities[key].map(identity=>blocked.has(identity.id)?structuredClone(history.sourceIdentities[key].find(old=>old.id===identity.id)):identity)
        }
        // A nova âncora é validada antes de procurar ausências no catálogo inteiro.
        reconciliation=reconcile(result.products,result.history)
        assert.ok(reconciliation.safety.reasons.length===0&&(!automaticArchive||reconciliation.safety.safeToArchive||reconciliation.safety.quarantine.active),
            'Reconciliação bloqueada: '+reconciliation.archiveBlockedReasons.join(', '))
        const preparedHistory=reconciliation.projectedIdentityMap?{...result.history,sourceIdentities:reconciliation.projectedIdentityMap}:result.history
        const transition=applyReconciliation({products:result.products,history:preparedHistory,reconciliation,now,
            archive:automaticArchive&&reconciliation.safety.safeToArchive&&reconciliation.allowArchive&&reconciliation.archiveCandidates.length>0,restore:reconciliation.safety.safeToRestore&&reconciliation.restoreCandidates.length>0})
        const observationChanged=!reconciliation.safety.quarantine.active&&recordObservations&&history.reconciliation?.persistObservations===true&&reconciliation.projectedIdentityMap&&
            JSON.stringify(reconciliation.projectedIdentityMap)!==JSON.stringify(history.sourceIdentities)
        if(observationChanged){
            transition.history=structuredClone(transition.history)
            transition.history.reconciliation={...transition.history.reconciliation,lastObservationEvidence:{at:now.toISOString(),runId:reconciliation.runId,
                readings:reconciliation.safety.readings,sourceSafety:{anchors:reconciliation.safety.anchors,expectedRange:reconciliation.safety.expectedRange,stable:reconciliation.safety.stable},
                states:reconciliation.publicRows.map(row=>({id:row.id,state:row.threeState,...(row.threeState==='PRESENTE'?{confirmedSourceImages:row.confirmedSourceImages}:{})})),previousRun:history.reconciliation?.lastObservationEvidence?.runId??null}}
        }
        const gradePlan=planSizeUpdates({products:transition.products,history:transition.history,first:readings.first,second:readings.second,quarantine:reconciliation.safety.quarantine})
        const originalForValidation=planSizeUpdates({products,history,first:readings.first,second:readings.second,quarantine:reconciliation.safety.quarantine}).products
        if(gradePlan.changes.length){transition.products=gradePlan.products;transition.history=structuredClone(!result.additions.length&&!transition.changed&&!observationChanged?history:transition.history);transition.history.lastSizeUpdate={at:now.toISOString(),readings:reconciliation.safety.readings,quarantine:reconciliation.safety.quarantine,changes:gradePlan.changes,productsDigest:digest(JSON.stringify(originalForValidation))}}
        const counts=validateProducts(transition.products,transition.history,originalForValidation)
        assertQuarantinePreserved({quarantine:reconciliation.safety.quarantine,beforeProducts:products,afterProducts:transition.products,beforeHistory:history,afterHistory:transition.history})
        const tombstones=transition.history.products.filter(record=>record.archivedAt).map(record=>({id:record.id,slug:record.publicSlug||record.snapshot?.slug}))
        const updatedSource=site.archiveArray?writeProducts(source,transition.products,{archivedProducts:tombstones}):writeProducts(source,transition.products)
        assertRuntimeUnchanged(source,updatedSource)
        await validateImageFiles(root,transition.products,transition.history,result.pending)
        const changed=gradePlan.changes.length>0||result.additions.length>0||transition.changed||Boolean(observationChanged)
        const quarantine=reconciliation.safety.quarantine
        const alteracoesTamanho=gradePlan.changes.map(change=>{
            const product=transition.products.find(p=>productId(p,transition.products)===change.productId), before=change.before||[]
            return {id:change.productId,nome:product.nome,slug:product.slug,opcao:product.variacoes?.find(v=>v.id===change.optionId)?.nome??null,
                tamanhosLoja:before,tamanhosFonte:change.after,saem:before.filter(size=>!change.after.includes(size)),entram:change.after.filter(size=>!before.includes(size))}
        })
        const report={...baseReport(),...counts,changed,alteracoesTamanho,status:reconciliation.safety.status,criticalAmbiguities:quarantine.criticalAmbiguities,quarantinedGroups:quarantine.quarantinedGroups,destructiveOperationsAllowed:reconciliation.safety.destructiveOperationsAllowed,
            quarentena:quarantine,novos:result.additions.length,novosLotes:result.batch?1:0,
            variantesNovas:result.additions.filter(addition=>addition.product.variantGroup).length,reutilizados:result.knownCount,
            restaurados:transition.restored.length,arquivados:transition.archived.length,
            nomes:result.additions.map(addition=>addition.product.nome),nomesRestaurados:transition.restored.map(row=>row.nome),nomesArquivados:transition.archived.map(row=>row.nome),
            lote:result.batch?.id??null,lotesNovidades:latestBatches(transition.history).slice(-1).map(batch=>({id:batch.id,nome:batch.label})),imagens:[...result.pending.keys()],
            revisoes:result.reviews,gruposJaConhecidos:result.knownCount,fronteiraIdentificada:true,fronteira:result.frontier.startIndex,
            ancoraUtilizada:result.frontier.anchorUsed,fallbackUtilizado:result.frontier.fallbackUsed,scoreFronteira:result.frontier.score,confiancaFronteira:result.frontier.confidence,
            candidatosAntesFronteira:result.frontier.candidates.length,candidatosNovosConfirmados:result.additions.length,candidatosNovosAmbiguos:result.reviews.length,
            ambiguidadesHistoricas:result.historicalAmbiguities,commitNecessario:changed,observacaoRegistrada:Boolean(observationChanged),
            testes:['Sintaxe JavaScript','Estrutura/IDs/códigos e snapshots','Integridade de imagens públicas e preservadas','Último lançamento/Black Friday','Entrega rápida e compra','Duas leituras HTTP/Chrome e SHA-256','Âncoras, completude e orçamento de arquivamento','Runtime e deep links preservados'],
            mensagem:changed?'Transação completa validada'+(dryRun?' somente em memória.':'.'):'Nenhuma mudança material; histórico e lotes preservados.'}
        await onReport(report)
        if(dryRun||!changed)return report
        assert.equal(await fs.readFile(sourcePath,'utf8'),source,'script.js mudou durante a consulta; nada será sobrescrito.')
        assert.equal(await fs.readFile(historyPath,'utf8'),historyText,'Histórico mudou durante a consulta; nada será sobrescrito.')
        const created=[]
        let dataTouched=false
        try {
            for(const [filename,image] of result.pending){
                const destination=path.join(root,filename)
                const handle=await fs.open(destination,'wx')
                created.push(destination)
                try {await handle.writeFile(image.bytes)} finally {await handle.close()}
            }
            assert.equal(await fs.readFile(sourcePath,'utf8'),source,'script.js foi editado durante a preparação das imagens.')
            assert.equal(await fs.readFile(historyPath,'utf8'),historyText,'Histórico foi editado durante a preparação das imagens.')
            dataTouched=true
            if(updatedSource!==source)await fs.writeFile(sourcePath,updatedSource)
            await fs.writeFile(historyPath,JSON.stringify(transition.history,null,2)+'\n')
            execFileSync(process.execPath,['--check',path.join(root,'script.js')],{cwd:root})
            execFileSync('git',['diff','--check'],{cwd:root})
        } catch(error){
            if(dataTouched){if(updatedSource!==source)await fs.writeFile(sourcePath,source);await fs.writeFile(historyPath,historyText)}
            for(const filename of created)await fs.unlink(filename) // Só arquivos criados por esta transação.
            throw error
        }
        return report
    } catch(error){
        error.report={...baseReport(),...error.details,fronteiraIdentificada:false,mensagem:error.message}
        throw error
    }
}
