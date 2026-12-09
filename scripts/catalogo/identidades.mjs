import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {digest,normalize,productId} from './model.mjs'
import {explicitType} from './fronteira.mjs'
import {fingerprintVisual,validateVisualFingerprint} from './impressao-visual.mjs'

const unique=values=>[...new Set(values)]
const list=value=>Array.isArray(value)?value:[]
const isHash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/u.test(value)
const isCode=value=>typeof value==='string'&&value.trim()&&/^[A-Za-z0-9][A-Za-z0-9 .\/-]*$/u.test(value)
const cleanCode=value=>isCode(value)?value.trim():null
const validDate=value=>typeof value==='string'&&Number.isFinite(Date.parse(value))
const levels=new Set(['strong','legacy-resolved','legacy-unresolved'])
const forbidden=/https?:\/\/|(?:C:)?[\\/]Users[\\/]|(?:precoBase|precoFornecedor|supplierPrice|supplierCost|authorization|cookie|token|credential|password)/iu
export const normalizeIdentityName=value=>normalize(value).replace(/[^a-z0-9]/gu,'')
export const normalizeDescription=value=>normalize(value).replace(/[^a-z0-9]+/gu,' ').replace(/\s+/gu,' ').trim()

const grade=value=>Array.isArray(value)&&value.length&&value.every(size=>typeof size==='string'&&size.trim())?[...new Set(value.map(size=>size.trim()))]:null
const safeDescription=value=>typeof value==='string'&&value.trim()&&!/R\s*\$|\d+,\d{2}|https?:\/\/|pre[cç]o|fornecedor/iu.test(value)?value.trim():null
const descriptionRow=value=>{const text=safeDescription(value);return text?{text,fingerprint:digest(normalizeDescription(text))}:null}
const sourceImage=(sha256,provenance,role='source',visual)=>isHash(sha256)?{sha256,role,provenance,...(visual?{visual}:{} )}:null
const textFromRows=rows=>list(rows).slice(1).map(safeDescription).filter(Boolean).filter(value=>!/^\s*\*+\s*$/u.test(value)).join('. ')
const uniqueBy=(values,key)=>[...new Map(values.map(value=>[key(value),value])).values()]
const safeEvidence=(kind,provenance)=>{assert.ok(typeof provenance==='string'&&!forbidden.test(provenance),'Proveniência deve ser uma referência local sem dados internos.');return {kind,provenance}}

function historicalHashes(record){
    const evidence=record.evidence||{},bindings=list(evidence.occurrences)
    const accepted=bindings.filter(binding=>!['rejected','other-variant'].includes(binding.role))
    const allowed=new Set(accepted.map(binding=>binding.imageSha256||binding.sha256))
    return uniqueBy([
        ...list(evidence.sourceImageFingerprints).filter(image=>!bindings.length||allowed.has(image.sha256||image.imageSha256)).map(image=>sourceImage(image.sha256||image.imageSha256,'catalog-history:sourceImageFingerprints','source',image.visual||image.imageVisual)),
        ...accepted.map(binding=>sourceImage(binding.imageSha256||binding.sha256,'catalog-history:occurrence',binding.role==='alternative'?'alternative':'source')),
        sourceImage(evidence.sourceImageSha256,'catalog-history:sourceImageSha256'),
        sourceImage(evidence.originalImageSha256,'catalog-history:originalImageSha256'),
    ].filter(Boolean),image=>image.sha256)
}

/** Constrói metadados internos; não altera produtos, fontes ou o histórico recebido. */
export function buildSourceIdentities({products,history,previous=history.sourceIdentities,confirmedAt=new Date().toISOString(),runId='bootstrap-source-identities',localEvidence=[],newProductIds=[]}={}){
    assert.ok(Array.isArray(products)&&Array.isArray(history?.products))
    assert.ok(validDate(confirmedAt)&&typeof runId==='string'&&runId)
    const prior=new Map([...list(previous?.consolidatedIdentities),...list(previous?.archivedIdentities),...list(previous?.identities)].map(identity=>[identity.id,identity]))
    const records=new Map(history.products.map(record=>[record.id,record]))
    const publicIds=new Set(products.map(product=>productId(product,products)))
    for(const id of prior.keys())if(!publicIds.has(id))assert.ok(records.get(id)?.archivedAt||records.get(id)?.consolidatedInto,'Identidade anterior saiu do mapa sem arquivamento histórico: '+id)
    const archivedIdentities=[...prior.values()].filter(identity=>!publicIds.has(identity.id)&&records.get(identity.id)?.archivedAt).map(identity=>structuredClone(identity))
    const consolidatedIdentities=[...prior.values()].filter(identity=>!publicIds.has(identity.id)&&records.get(identity.id)?.consolidatedInto).map(identity=>structuredClone(identity))
    const codeCounts=new Map()
    for(const product of products)if(cleanCode(product.codigoFornecedor))codeCounts.set(product.codigoFornecedor,(codeCounts.get(product.codigoFornecedor)||0)+1)
    const identities=products.map(product=>{
        const id=productId(product,products),record=records.get(id)
        assert.ok(record,'Produto público sem registro histórico: '+id)
        const old=prior.get(id),local=localEvidence.filter(evidence=>evidence.id===id)
        const knownCode=cleanCode(product.codigoFornecedor)
        const historicalCode=cleanCode(record.evidence?.codigoFornecedor)
        const referenceConfirmed=Boolean(knownCode&&knownCode===historicalCode&&codeCounts.get(knownCode)===1)
        const references=unique([...(old?.references||[]),...(referenceConfirmed?[knownCode]:[]),...local.filter(evidence=>evidence.referenceConfirmed&&evidence.reference===knownCode).map(evidence=>evidence.reference)].filter(isCode))
        const rejected=new Set(list(record.evidence?.occurrences).filter(binding=>['rejected','other-variant'].includes(binding.role)).map(binding=>binding.imageSha256||binding.sha256))
        const sources=uniqueBy([...(old?.sourceImages||[]),...historicalHashes(record),...local.flatMap(evidence=>list(evidence.sourceImages))].filter(image=>isHash(image.sha256)&&!rejected.has(image.sha256)),image=>image.sha256)
        const historicalStrong=historicalHashes(record).length>0
        const documentedBridge=local.some(evidence=>evidence.kind==='historical-original-bridge'||evidence.kind==='historical-source-import')
        const inheritedResolved=local.some(evidence=>evidence.kind==='historical-import-record')
        const establishedStatus=referenceConfirmed||historicalStrong?'strong':documentedBridge||inheritedResolved?'legacy-resolved':'legacy-unresolved'
        const rank={'legacy-unresolved':0,'legacy-resolved':1,strong:2}
        const sourceIdentityStatus=levels.has(old?.sourceIdentityStatus)&&rank[old.sourceIdentityStatus]>rank[establishedStatus]?old.sourceIdentityStatus:establishedStatus
        const bindings=uniqueBy([...(old?.occurrenceBindings||[]),...list(record.evidence?.occurrences).filter(binding=>!['rejected','other-variant'].includes(binding.role)).map(binding=>({sourceKey:binding.sourceKey,imageSha256:binding.imageSha256||binding.sha256,role:binding.role||'primary'})),...local.flatMap(evidence=>list(evidence.occurrenceBindings))].filter(binding=>typeof binding.sourceKey==='string'&&isHash(binding.imageSha256)),binding=>JSON.stringify([binding.sourceKey,binding.imageSha256]))
        const descriptions=uniqueBy([...(old?.descriptions||[]),descriptionRow(product.descricao),...local.map(evidence=>descriptionRow(evidence.description))].filter(Boolean),row=>row.fingerprint)
        const sizes=uniqueBy([...(old?.sizes||[]),grade(product.tamanhos),...local.map(evidence=>grade(evidence.tamanhos))].filter(Boolean),row=>JSON.stringify([...row].sort()))
        const evidence=[...(old?.evidence||[]),...(referenceConfirmed?[safeEvidence('official-reference-existing','catalog-history:evidence.codigoFornecedor')]:[]),...(historicalStrong?[safeEvidence('source-fingerprint-existing','catalog-history:evidence')]:[]),...local.map(row=>safeEvidence(row.kind,row.provenance))]
        const observationMemory=Object.fromEntries(Object.entries(old||{}).filter(([key])=>/^lastObservation/u.test(key)).map(([key,value])=>[key,structuredClone(value)]))
        return {id,publicName:product.nome,category:product.categoria,type:explicitType(product.nome),
            references,normalizedNames:unique([...(old?.normalizedNames||[]),normalizeIdentityName(product.nome),...local.map(evidence=>normalizeIdentityName(evidence.nome||product.nome)),
                ...local.flatMap(evidence=>list(evidence.aliases)).filter(alias=>typeof alias==='string'&&explicitType(alias)===explicitType(product.nome)).map(normalizeIdentityName)]),
            sizes,descriptions,sourceImages:sources,publicImageHashes:unique([...(old?.publicImageHashes||[]),record.evidence?.imageSha256,...local.map(evidence=>evidence.publicImageSha256)].filter(isHash)),
            publicImageFeatures:uniqueBy([...(old?.publicImageFeatures||[]),...local.filter(row=>isHash(row.publicImageSha256)&&row.publicImageVisual).map(row=>({sha256:row.publicImageSha256,visual:row.publicImageVisual}))],row=>row.sha256),
            occurrenceBindings:bindings,firstKnownBatch:old?.firstKnownBatch||record.batchIds?.[0]||null,
            firstKnownPosition:old?.firstKnownPosition??local.find(evidence=>Number.isSafeInteger(evidence.position))?.position??null,
            sourceIdentityStatus,confidence:sourceIdentityStatus,
            establishedAt:old?.establishedAt||(sourceIdentityStatus==='legacy-unresolved'?null:confirmedAt),establishedRun:old?.establishedRun||(sourceIdentityStatus==='legacy-unresolved'?null:runId),
            lastSeenAt:old?.lastSeenAt||record.lastSeenAt||null,lastSeenRun:old?.lastSeenRun||null,lastSeenPeriod:old?.lastSeenPeriod??null,
            missingSince:old?.missingSince||null,missingRuns:old?.missingRuns||0,lastMissingRun:old?.lastMissingRun||null,lastMissingPeriod:old?.lastMissingPeriod??null,
            requiredMissingRuns:old?.requiredMissingRuns||(newProductIds.includes(id)&&sourceIdentityStatus==='strong'?1:2),
            allowAutomaticArchive:sourceIdentityStatus==='strong'&&old?.allowAutomaticArchive===true,
            ...observationMemory,
            evidence:uniqueBy(evidence,row=>JSON.stringify(row)),
        }
    })
    const counts={strong:identities.filter(identity=>identity.sourceIdentityStatus==='strong').length,legacyResolved:identities.filter(identity=>identity.sourceIdentityStatus==='legacy-resolved').length,legacyUnresolved:identities.filter(identity=>identity.sourceIdentityStatus==='legacy-unresolved').length}
    const result={version:1,createdAt:previous?.createdAt||confirmedAt,runId,identities,archivedIdentities,...(consolidatedIdentities.length?{consolidatedIdentities}:{}),counts}
    assert.ok(newProductIds.every(id=>identities.some(identity=>identity.id===id&&identity.sourceIdentityStatus==='strong')),'Produto novo deve nascer com identidade forte.')
    validateSourceIdentities(result,products)
    return result
}

export function validateSourceIdentities(map,products){
    assert.equal(map.version,1)
    assert.ok(Array.isArray(map.identities)&&map.identities.length===products.length,'Mapa deve cobrir cada produto público.')
    const ids=new Set(products.map(product=>productId(product,products)))
    assert.equal(new Set(map.identities.map(identity=>identity.id)).size,products.length,'Identidade de origem duplicada.')
    assert.ok(map.archivedIdentities===undefined||Array.isArray(map.archivedIdentities),'Mapa histórico de arquivados inválido.')
    const archived=list(map.archivedIdentities)
    const consolidated=list(map.consolidatedIdentities)
    assert.equal(new Set(archived.map(identity=>identity.id)).size,archived.length,'Identidade arquivada duplicada.')
    assert.ok(archived.every(identity=>!ids.has(identity.id)),'Identidade pública também está arquivada.')
    assert.equal(new Set([...map.identities,...archived,...consolidated].map(i=>i.id)).size,map.identities.length+archived.length+consolidated.length,'Identidade repetida entre estados.')
    assert.ok(map.identities.every(identity=>ids.has(identity.id)),'Identidade pública fora do catálogo.')
    for(const identity of [...map.identities,...archived,...consolidated]){
        assert.ok(typeof identity.id==='string'&&identity.id.trim()&&levels.has(identity.sourceIdentityStatus))
        assert.ok(identity.references.every(isCode)&&identity.sourceImages.every(image=>isHash(image.sha256)))
        for(const image of identity.sourceImages)if(image.visual)validateVisualFingerprint(image.visual)
        for(const image of list(identity.publicImageFeatures)){assert.ok(isHash(image.sha256));validateVisualFingerprint(image.visual)}
        assert.ok(identity.descriptions.every(row=>typeof row.text==='string'&&row.fingerprint===digest(normalizeDescription(row.text))))
        assert.ok(Number.isSafeInteger(identity.requiredMissingRuns)&&identity.requiredMissingRuns>=1)
        assert.ok(Number.isSafeInteger(identity.missingRuns)&&identity.missingRuns>=0)
        if(identity.sourceIdentityStatus==='legacy-unresolved')assert.equal(identity.allowAutomaticArchive,false)
    }
    assert.ok(!forbidden.test(JSON.stringify(map,(key,value)=>key==='gridRGBbase64'?undefined:value)),'Mapa contém URL, dado interno ou caminho local.')
    return true
}

const historicalRevision='c6ba0dbedefa8019a71eb6523a0200c7012556ee'
const earlyRevision='dfb7d8c2166d31cd6988fe134e930ca693811c99'
const codeRevision='db9ff553a5eaaac0d237efa2ea63de018cee1237'

/** Recupera só provas verificáveis de relatórios Git antigos; nada é restaurado em assets/. */
export async function collectHistoricalIdentityEvidence({root,products,history,readGit,includeVisual=true}={}){
    const git=readGit||((revision,filename)=>execFileSync('git',['show',revision+':'+filename],{cwd:root,maxBuffer:24*1024*1024,stdio:['ignore','pipe','ignore']}))
    const optional=(revision,filename)=>{try{return git(revision,filename)}catch{return null}}
    const json=(revision,filename)=>{const value=optional(revision,filename);return value?JSON.parse(value.toString('utf8')):null}
    const evidence=[],conflicts=[],cache=new Map(),visualCache=new Map(),currentImages=new Map()
    const visualFor=async bytes=>{
        if(!includeVisual)return undefined
        const hash=digest(bytes)
        if(!visualCache.has(hash))visualCache.set(hash,fingerprintVisual(bytes))
        return visualCache.get(hash)
    }
    for(let start=0;start<products.length;start+=3){
        await Promise.all(products.slice(start,start+3).map(async product=>{
            const target=path.resolve(root,product.imagem)
            assert.ok(target.startsWith(path.resolve(root,'assets/imagens/produtos')+path.sep),'Asset fora da pasta de produtos.')
            let current
            try{current=await fs.readFile(target)}catch{currentImages.set(product.imagem,null);return}
            const sha256=digest(current),visual=await visualFor(current)
            currentImages.set(product.imagem,sha256)
            if(visual&&history.products.find(record=>record.id===productId(product,products))?.evidence.imageSha256===sha256)evidence.push({id:productId(product,products),nome:product.nome,kind:'public-image-fingerprint',provenance:'local-public-image:'+product.imagem,publicImageSha256:sha256,publicImageVisual:visual,sourceImages:[]})
        }))
    }
    const bytes=(revision,filename)=>{const key=revision+':'+filename;if(!cache.has(key))cache.set(key,optional(revision,filename));return cache.get(key)}
    const records=new Map(history.products.map(record=>[record.id,record]))
    const match=(row)=>products.filter(product=>product.imagem===row.imagem&&product.categoria===row.categoria&&normalizeIdentityName(product.nome)===normalizeIdentityName(row.nome))
    const verifyFinal=(product,revision)=>{
        const before=bytes(revision,product.imagem),record=records.get(productId(product,products))
        return before&&digest(before)===record?.evidence.imageSha256&&digest(before)===currentImages.get(product.imagem)?digest(before):null
    }
    const plan=json(historicalRevision,'verificacao/expansao-completa/plano-imagens.json')||[]
    for(const row of plan){
        const matches=match(row)
        if(matches.length!==1)continue
        const product=matches[0],publicImageSha256=verifyFinal(product,historicalRevision)
        if(!publicImageSha256){conflicts.push({id:productId(product,products),nome:product.nome,reason:'final-historico-nao-corresponde-ao-asset-atual'});continue}
        const original=bytes(historicalRevision,row.original||row.imagem)
        if(!original){conflicts.push({id:productId(product,products),nome:product.nome,reason:'original-historico-nao-localizado'});continue}
        const sourceSha256=digest(original),provenance=historicalRevision+':verificacao/expansao-completa/plano-imagens.json#'+row.indice
        evidence.push({id:productId(product,products),nome:product.nome,kind:row.recorte?'historical-original-bridge':'historical-source-import',provenance,
            reference:cleanCode(row.codigo),referenceConfirmed:cleanCode(row.codigo)===cleanCode(product.codigoFornecedor),
            publicImageSha256,sourceImages:[sourceImage(sourceSha256,provenance,'source',await visualFor(original))],tamanhos:grade(row.tamanhos),description:textFromRows(row.textos),position:Number.isSafeInteger(row.indice)?row.indice+1:null})
    }
    const early=json(earlyRevision,'verificacao/importacao.json')
    const analysis=json(historicalRevision,'verificacao/expansao-completa/analise.json')
    const cropScript=optional(earlyRevision,'verificacao/recortar-imagens.ps1')?.toString('utf8')||''
    const explicitCrops=[...cropScript.matchAll(/@\{nome='([^']+)'/gu)].map(match=>match[1])
    let earlyTree=[]
    try {earlyTree=execFileSync('git',['ls-tree','-r','--name-only',earlyRevision,'assets/imagens/produtos'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim().split(/\r?\n/u)}catch{}
    for(const row of list(early?.importados)){
        const matches=match(row)
        if(matches.length!==1)continue
        const product=matches[0],id=productId(product,products),publicImageSha256=verifyFinal(product,earlyRevision)
        if(!publicImageSha256)continue
        const sourceRows=list(analysis?.existentes).filter(entry=>normalizeIdentityName(entry.nome)===normalizeIdentityName(product.nome)).flatMap(entry=>list(entry.ocorrencias)).filter(entry=>entry.indice===row.i&&entry.categoria===product.categoria)
        const source=sourceRows.length===1?sourceRows[0]:null
        const stem=path.posix.basename(row.imagem,path.posix.extname(row.imagem))
        const originalPath=explicitCrops.includes(stem)?earlyTree.find(filename=>filename.startsWith('assets/imagens/produtos/'+stem+'-original.')):row.shared?null:row.imagem
        const original=originalPath?bytes(earlyRevision,originalPath):null
        const provenance=earlyRevision+':verificacao/importacao.json#'+row.i
        evidence.push({id,nome:product.nome,kind:original?'historical-source-import':'historical-import-record',provenance,publicImageSha256,
            reference:cleanCode(row.code),referenceConfirmed:cleanCode(row.code)===cleanCode(product.codigoFornecedor),
            sourceImages:original?[sourceImage(digest(original),provenance,'source',await visualFor(original))]:[],tamanhos:grade(row.tamanhos),description:source?textFromRows(source.textos):null,position:Number.isSafeInteger(row.i)?row.i+1:null})
    }
    const codes=json(codeRevision,'verificacao/v2-codigos-fornecedor.json')
    for(const product of products){
        if(!product.codigoFornecedor)continue
        const rows=list(codes?.produtos).filter(row=>row.categoria===product.categoria&&normalizeIdentityName(row.nome)===normalizeIdentityName(product.nome)&&row.codigoFornecedor===product.codigoFornecedor)
        if(rows.length!==1)continue
        const row=rows[0],sources=list(row.fontes).filter(source=>source.codigo===product.codigoFornecedor)
        if(!sources.length)continue
        const texts=unique(sources.map(source=>safeDescription(String(source.textos||'').split(/\r?\n/u).slice(2).join('. '))).filter(Boolean))
        evidence.push({id:productId(product,products),nome:product.nome,kind:'official-reference-historical-report',provenance:codeRevision+':verificacao/v2-codigos-fornecedor.json',reference:product.codigoFornecedor,referenceConfirmed:true,sourceImages:[],description:texts.length===1?texts[0]:null})
    }
    return {evidence,conflicts,stats:{productsCovered:new Set(evidence.filter(row=>row.kind!=='public-image-fingerprint').map(row=>row.id)).size,sourceImageBridges:evidence.filter(row=>row.sourceImages.length).length,descriptions:evidence.filter(row=>row.description).length,historicalConflicts:conflicts.length,visualPublicProducts:evidence.filter(row=>row.publicImageVisual).length,visualSourceBridges:evidence.filter(row=>row.sourceImages.some(image=>image.visual)).length}}
}
