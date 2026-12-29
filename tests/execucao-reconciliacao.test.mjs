import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import {executeUpdate} from '../scripts/catalogo/atualizador.mjs'
import {SOURCE_URL,digest,productId,productSlug,readSite,validateProducts,stabilizeProductIdentities,writeStorefront,storefrontPath} from '../scripts/catalogo/model.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {parseCatalogo} from '../scripts/catalogo/fonte.mjs'
import {inspectImage,newImagePath} from '../scripts/catalogo/imagens.mjs'
import {buildSourceIdentities} from '../scripts/catalogo/identidades.mjs'

const now=new Date('2026-11-30T15:00:00Z')
const product=(nome,index)=>({nome,codigoFornecedor:String(index+1).padStart(3,'0'),categoria:'Vestidos',preco:null,precoRegular:190,precoBlackFriday:index<3?null:161.5,tamanhos:['P','M'],cores:null,novidade:index<3,blackFriday:index>=3,disponivel:true,entregaRapida:false,descricao:null,imagem:'assets/imagens/produtos/fixture-'+index+'.png'})

function sourceHTML(products,{orphan=false}={}) {
    const columns=products.map(p=>`<div class="coluna"><div class="tyJCtd"><img src="https://lh3.googleusercontent.com/fixture-${p.codigoFornecedor}=w1280"></div><div class="tyJCtd" id="fonte-${p.codigoFornecedor}"><p>${p.nome}</p><p>Cód: ${p.codigoFornecedor}</p><p>(P,M) R$ 100,00</p></div></div>`).join('')
    return '<!doctype html><html><body><section id="secao">'+columns+(orphan?'<div class="tyJCtd" id="orfa"><p>usa Laisa</p><p>(P-M) R$ 100,00</p></div>':'')+'</section></body></html>'
}

async function fixture({extras=1,archived=false}={}) {
    const parent=path.resolve('verificacao/testes-reconciliacao')
    await fs.mkdir(parent,{recursive:true})
    const root=await fs.mkdtemp(path.join(parent,'exec-'))
    await fs.mkdir(path.join(root,'assets/imagens/produtos'),{recursive:true})
    await fs.mkdir(path.join(root,'data'))
    const all=stabilizeProductIdentities(['Vestido Ancora A','Vestido Ancora B','Vestido Ancora C',...Array.from({length:extras},(_,i)=>'Vestido Alvo '+(i+1))].map(product))
    const bytesByCode=new Map()
    for(const [index,p] of all.entries()){
        const bytes=await sharp({create:{width:300,height:500,channels:3,background:{r:20+index*20,g:70,b:120}}}).png().toBuffer()
        bytesByCode.set(p.codigoFornecedor,bytes)
        await fs.writeFile(path.join(root,p.imagem),bytes)
    }
    const parsed=parseCatalogo(sourceHTML(all))
    assert.equal(parsed.errors.length,0)
    const records=all.map((p,index)=>({id:p.identityKey,nome:p.nome,batchIds:[index<3?'atual':'legado'],blackFridayEligible:true,lastSeenAt:null,
        evidence:{codigoFornecedor:p.codigoFornecedor,sourceKeys:[parsed.items[index].sourceKey],imageUrls:[],imageSha256:digest(bytesByCode.get(p.codigoFornecedor)),sourceImageFingerprints:[{sha256:digest(bytesByCode.get(p.codigoFornecedor)),sourceKeys:[parsed.items[index].sourceKey]}]}}))
    const history={schemaVersion:1,source:{url:SOURCE_URL,validation:{recognizedProducts:all.length,productsWithoutImages:0,structuralFormat:parsed.stats.structuralFormat},
        frontier:createAnchor(all.slice(0,3).map((p,index)=>({...p,productId:p.identityKey,...records[index].evidence})),{batchId:'atual'})},
        baseline:{productCount:all.length,fastDeliveryIds:[],maxObservedImportSize:20},reconciliation:{automaticArchivingEnabled:true},
        batches:[{id:'legado',label:'Legado',legacy:true,productIds:records.slice(3).map(r=>r.id)},{id:'atual',label:'Atual',legacy:false,productIds:records.slice(0,3).map(r=>r.id)}],products:records}
    const products=archived?all.slice(0,-1):all
    const tombstones=[]
    if(archived){
        const p=all.at(-1),record=records.at(-1)
        Object.assign(record,{archivedAt:'2026-11-29T12:00:00Z',archiveReason:'ausente-na-fonte',status:'archived',snapshot:structuredClone(p),publicSlug:p.slug})
        tombstones.push({id:p.identityKey,slug:p.slug})
    }
    validateProducts(products,history)
    const source='let produtos = '+JSON.stringify(products,null,2)+'\nlet produtosArquivados = '+JSON.stringify(tombstones)+'\nconst WHATSAPP_NUMBER = \'5511927322981\'\n'
    await fs.writeFile(path.join(root,'script.js'),source)
    await fs.writeFile(path.join(root,'data/catalog-history.json'),JSON.stringify(history,null,2)+'\n')
    return {root,all,products,history,bytesByCode}
}

function sourceTransport(f,sourceProducts,{orphan=false,secondProducts=sourceProducts,missingFingerprints=false}={}) {
    let reads=0,renders=0
    const pages=[sourceHTML(sourceProducts,{orphan}),sourceHTML(secondProducts,{orphan})]
    const fetchImpl=async url=>{
        assert.equal(url,SOURCE_URL,'Todos os bytes das imagens devem vir do cache validado do Chrome.')
        const html=pages[Math.min(reads++,1)]
        return new Response(html,{headers:{'content-type':'text/html'}})
    }
    const renderSource=async({url,parsedItems,fingerprintImages})=>{
        assert.equal(url,SOURCE_URL);assert.equal(fingerprintImages,true)
        const parsed=parseCatalogo(pages[Math.min(renders++,1)]),imageBytes=new Map()
        const imageFingerprints=parsed.items.map(item=>{
            const bytes=f.bytesByCode.get(item.codigoFornecedor)
            assert.ok(bytes,'Fixture sem imagem: '+item.nome)
            imageBytes.set(item.sourceKey,bytes)
            return {sourceKeys:[item.sourceKey],imageUrl:item.imageUrl,status:200,sha256:digest(bytes),width:300,height:500,format:'png',extension:'png'}
        })
        return {items:parsed.items,parseErrors:parsed.errors,nodes:parsedItems.map((item,visualOrder)=>({sourceKey:item.sourceKey,visible:true,visualOrder,alternatives:1,hiddenAlternatives:0,imageURLs:[item.imageUrl]})),
            metadata:{url:SOURCE_URL},imageFingerprints:missingFingerprints?[]:imageFingerprints,imageBytes,fingerprintComplete:!missingFingerprints}
    }
    return {fetchImpl,renderSource,reads:()=>reads,renders:()=>renders}
}

async function filesSnapshot(root) {
    const output={}
    const visit=async relative=>{
        for(const entry of await fs.readdir(path.join(root,relative),{withFileTypes:true})){
            const file=path.join(relative,entry.name)
            if(entry.isDirectory())await visit(file)
            else output[file]=digest(await fs.readFile(path.join(root,file)))
        }
    }
    await visit('')
    return output
}

test('orquestração real usa duas leituras HTTP/Chrome e dry-run projeta lançamento sem escrita',async()=>{
    const f=await fixture(),newProduct=product('Vestido Inedito',9)
    f.bytesByCode.set(newProduct.codigoFornecedor,await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer())
    const transport=sourceTransport(f,[newProduct,...f.all]),before=await filesSnapshot(f.root)
    const report=await executeUpdate({root:f.root,...transport,dryRun:true,now})
    assert.equal(transport.reads(),2);assert.equal(transport.renders(),2)
    assert.equal(report.novos,1);assert.equal(report.total,5);assert.equal(report.changed,true);assert.equal(report.dryRun,true)
    assert.equal(report.arquivados,0);assert.equal(report.reconciliacao.present.length,5)
    assert.equal(report.reconciliacao.safety.safeToArchive,true)
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('V3 incorpora lançamento no JSON isolado e a repetição não duplica o produto',async()=>{
    const f=await fixture(), newProduct=product('Vestido Teste V3',9)
    const runtime=path.join(f.root,'script.js'), json=path.join(f.root,storefrontPath)
    const original=await fs.readFile(runtime,'utf8')
    await fs.writeFile(json,writeStorefront(readSite(original)))
    f.bytesByCode.set(newProduct.codigoFornecedor,await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer())
    const source=[newProduct,...f.all], snapshot=await filesSnapshot(f.root)
    const dry=await executeUpdate({root:f.root,...sourceTransport(f,source),dryRun:true,now})
    assert.equal(dry.novos,1)
    assert.deepEqual(await filesSnapshot(f.root),snapshot)
    const result=await executeUpdate({root:f.root,...sourceTransport(f,source),now})
    assert.equal(result.novos,1)
    assert.equal(await fs.readFile(runtime,'utf8'),original)
    const updated=readSite(await fs.readFile(json,'utf8'))
    assert.equal(updated.products.filter(p=>p.nome===newProduct.nome).length,1)
    const after=await filesSnapshot(f.root)
    const repeat=await executeUpdate({root:f.root,...sourceTransport(f,source),dryRun:true,now})
    assert.equal(repeat.novos,0)
    assert.deepEqual(await filesSnapshot(f.root),after)
})

test('fonte parcial retorna diagnóstico completo e bloqueia escrita inclusive em modo normal',async()=>{
    const f=await fixture(),transport=sourceTransport(f,f.all.slice(0,3),{orphan:true}),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now}),error=>{
        assert.match(error.message,/Fonte não validada|Estrutura da fonte exige revisão/)
        assert.ok(error.report.reconciliacao)
        assert.ok(error.report.fonteProblemas.some(problem=>problem.code==='PARSE_ORPHAN_PRICE_LINE'))
        assert.equal(error.report.reconciliacao.archiveCandidates.length,0)
        assert.ok(error.report.reconciliacao.archiveBlockedReasons.includes('fonte-parcial-ou-parsing-incompleto'))
        assert.equal(error.report.changed,false);assert.equal(error.report.arquivados,0)
        return true
    })
    assert.equal(transport.reads(),2);assert.deepEqual(await filesSnapshot(f.root),before)
})

test('transação sem lançamento arquiva somente ausência confirmada e mantém arquivo físico',async()=>{
    const f=await fixture(),old=f.all.at(-1),transport=sourceTransport(f,f.all.slice(0,3))
    const imageBefore=await fs.readFile(path.join(f.root,old.imagem))
    const report=await executeUpdate({root:f.root,...transport,now,automaticArchive:true})
    assert.equal(report.novos,0);assert.equal(report.arquivados,1);assert.equal(report.total,3);assert.equal(report.changed,true)
    const site=readSite(await fs.readFile(path.join(f.root,'script.js'),'utf8'))
    assert.equal(site.products.length,3);assert.deepEqual(site.archivedProducts,[{id:old.identityKey,slug:old.slug}])
    const history=JSON.parse(await fs.readFile(path.join(f.root,'data/catalog-history.json'),'utf8'))
    const record=history.products.find(record=>record.id===old.identityKey)
    assert.equal(record.snapshot.identityKey,old.identityKey);assert.equal(record.snapshot.slug,old.slug)
    assert.equal(record.snapshot.imagem,old.imagem);assert.equal(record.archiveEvidence.readings.length,2)
    assert.equal(record.archiveEvidence.sourceSafety.stable,true)
    assert.deepEqual(await fs.readFile(path.join(f.root,old.imagem)),imageBefore)
    validateProducts(site.products,history)
})

test('restauração sem lançamento preserva ID, slug, imagem e remove tombstone',async()=>{
    const f=await fixture({archived:true}),old=f.all.at(-1),transport=sourceTransport(f,f.all)
    const report=await executeUpdate({root:f.root,...transport,now})
    assert.equal(report.novos,0);assert.equal(report.restaurados,1);assert.equal(report.total,4)
    const site=readSite(await fs.readFile(path.join(f.root,'script.js'),'utf8'))
    const restored=site.products.find(p=>productId(p,site.products)===old.identityKey)
    assert.ok(restored);assert.equal(productSlug(restored,site.products),old.slug);assert.equal(restored.imagem,old.imagem)
    assert.deepEqual(site.archivedProducts,[])
    const history=JSON.parse(await fs.readFile(path.join(f.root,'data/catalog-history.json'),'utf8'))
    assert.equal(history.products.at(-1).restoredAt,now.toISOString());assert.equal(history.products.at(-1).archivedAt,null)
    validateProducts(site.products,history)
})

test('reaparição antes da âncora com código oficial e foto nova restaura sem duplicar',async()=>{
    const f=await fixture({archived:true}),old=f.all.at(-1)
    f.bytesByCode.set(old.codigoFornecedor,await sharp({create:{width:300,height:500,channels:3,background:'orange'}}).png().toBuffer())
    const transport=sourceTransport(f,[old,...f.all.slice(0,3)])
    const report=await executeUpdate({root:f.root,...transport,now})
    assert.equal(report.novos,0);assert.equal(report.restaurados,1);assert.equal(report.total,4)
    const site=readSite(await fs.readFile(path.join(f.root,'script.js'),'utf8'))
    assert.equal(site.products.filter(p=>p.identityKey===old.identityKey).length,1)
    assert.equal(site.products.at(-1).imagem,old.imagem)
})

test('arquivado reapresentado no mesmo prefixo do lançamento não quebra a cobertura da nova âncora',async()=>{
    const f=await fixture({archived:true}),old=f.all.at(-1),newProduct=product('Vestido Inedito',9)
    f.bytesByCode.set(newProduct.codigoFornecedor,await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer())
    const transport=sourceTransport(f,[newProduct,old,...f.all.slice(0,3)])
    const report=await executeUpdate({root:f.root,...transport,now})
    assert.equal(report.novos,1);assert.equal(report.restaurados,1);assert.equal(report.total,5)
    const site=readSite(await fs.readFile(path.join(f.root,'script.js'),'utf8'))
    assert.equal(site.products.filter(p=>p.identityKey===old.identityKey).length,1)
    const history=JSON.parse(await fs.readFile(path.join(f.root,'data/catalog-history.json'),'utf8'))
    assert.equal(new Set(history.source.frontier.entries.map(entry=>entry.productId)).size,2)
    assert.ok(history.source.frontier.entries.some(entry=>entry.productId===old.identityKey))
    validateProducts(site.products,history)
})

test('retirada em massa aborta transação inteira mesmo com lançamento válido pronto',async()=>{
    const f=await fixture({extras:2}),newProduct=product('Vestido Inedito',9)
    f.bytesByCode.set(newProduct.codigoFornecedor,await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer())
    const transport=sourceTransport(f,[newProduct,...f.all.slice(0,3)]),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now,automaticArchive:true}),error=>{
        assert.match(error.message,/Reconciliação bloqueada/)
        assert.equal(error.report.reconciliacao.safety.massRemovalBlocked,true)
        assert.equal(error.report.changed,false);assert.equal(error.report.novos,0);assert.equal(error.report.arquivados,0)
        return true
    })
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('lançamento não recalibra o limite de volume para aceitar uma fonte fora da linha de base antiga',async()=>{
    const f=await fixture(),newProduct=product('Vestido Inedito',9)
    f.history.baseline.maxObservedImportSize=3
    await fs.writeFile(path.join(f.root,'data/catalog-history.json'),JSON.stringify(f.history,null,2)+'\n')
    const sourceExtras=Array.from({length:4},(_,index)=>product('Vestido Historico Extra '+index,index+99))
    const bytes=await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer()
    for(const p of [newProduct,...sourceExtras])f.bytesByCode.set(p.codigoFornecedor,bytes)
    const transport=sourceTransport(f,[newProduct,...f.all,...sourceExtras]),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now}),error=>{
        assert.match(error.message,/Fonte não validada|Reconciliação bloqueada/)
        assert.ok(error.report.reconciliacao.archiveBlockedReasons.includes('quantidade-da-fonte-fora-do-intervalo-historico'))
        assert.equal(error.report.changed,false);assert.equal(error.report.novos,0)
        assert.equal(error.report.reconciliacao.safety.expectedRange.maximum,7)
        return true
    })
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('sem mudança material não regrava catálogo, histórico ou imagens',async()=>{
    const f=await fixture(),transport=sourceTransport(f,f.all),before=await filesSnapshot(f.root)
    const report=await executeUpdate({root:f.root,...transport,now})
    assert.equal(report.changed,false);assert.equal(report.commitNecessario,false)
    assert.equal(report.novos,0);assert.equal(report.arquivados,0);assert.equal(report.restaurados,0)
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('tamanho que mudou na fonte aparece no relatório sem gravar nada no dry-run',async()=>{
    const f=await fixture(),alvo=f.products.at(-1),registro=f.history.products.at(-1)
    alvo.tamanhos=['P','M','G']
    registro.evidence.occurrences=[{sourceKey:registro.evidence.sourceKeys[0],imageSha256:registro.evidence.imageSha256,role:'primary'}]
    await fs.writeFile(path.join(f.root,'script.js'),'let produtos = '+JSON.stringify(f.products,null,2)+'\nlet produtosArquivados = []\nconst WHATSAPP_NUMBER = \'5511927322981\'\n')
    await fs.writeFile(path.join(f.root,'data/catalog-history.json'),JSON.stringify(f.history,null,2)+'\n')
    const before=await filesSnapshot(f.root),report=await executeUpdate({root:f.root,...sourceTransport(f,f.all),now,dryRun:true})
    assert.deepEqual(report.alteracoesTamanho,[{id:alvo.identityKey,nome:alvo.nome,slug:alvo.slug,opcao:null,tamanhosLoja:['P','M','G'],tamanhosFonte:['P','M'],saem:['G'],entram:[]}])
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('execução padrão não arquiva mesmo com ausência confirmada e opção histórica permissiva',async()=>{
    const f=await fixture(),transport=sourceTransport(f,f.all.slice(0,3)),before=await filesSnapshot(f.root)
    const report=await executeUpdate({root:f.root,...transport,now})
    assert.equal(report.arquivados,0);assert.equal(report.total,4);assert.equal(report.changed,false)
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('memória semanal só é persistida com opção e política explícitas, sem alterar produtos',async()=>{
    const f=await fixture()
    f.history.sourceIdentities=buildSourceIdentities({products:f.products,history:f.history,confirmedAt:'2026-11-20T12:00:00Z',runId:'mapeamento-anterior'})
    f.history.reconciliation={automaticArchivingEnabled:false,persistObservations:true}
    await fs.writeFile(path.join(f.root,'data/catalog-history.json'),JSON.stringify(f.history,null,2)+'\n')
    const transport=sourceTransport(f,f.all),before=await filesSnapshot(f.root)
    const first=await executeUpdate({root:f.root,...transport,now})
    assert.equal(first.changed,false)
    assert.deepEqual(await filesSnapshot(f.root),before)
    const recorded=await executeUpdate({root:f.root,...sourceTransport(f,f.all),now,recordObservations:true})
    assert.equal(recorded.changed,true);assert.equal(recorded.observacaoRegistrada,true)
    assert.equal(recorded.novos,0);assert.equal(recorded.arquivados,0);assert.equal(recorded.restaurados,0)
    const after=await filesSnapshot(f.root)
    assert.equal(after['script.js'],before['script.js'])
    for(const [filename,hash] of Object.entries(before))if(filename!=='data'+path.sep+'catalog-history.json')assert.equal(after[filename],hash)
    const history=JSON.parse(await fs.readFile(path.join(f.root,'data/catalog-history.json'),'utf8'))
    assert.ok(history.sourceIdentities.identities.every(identity=>identity.lastSeenAt===now.toISOString()&&identity.missingRuns===0))
    assert.equal(history.reconciliation.lastObservationEvidence.states.length,4)
})

test('fingerprints incompletos bloqueiam arquivamento mesmo com nomes e HTTP/Chrome iguais',async()=>{
    const f=await fixture(),transport=sourceTransport(f,f.all.slice(0,3),{missingFingerprints:true}),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now}),error=>{
        assert.equal(error.report.reconciliacao.safety.safeToArchive,false)
        assert.ok(error.report.reconciliacao.archiveBlockedReasons.includes('fingerprints-da-fonte-incompletos'))
        return true
    })
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('mudança material entre as duas leituras aborta com diagnóstico e sem escrita',async()=>{
    const f=await fixture(),transport=sourceTransport(f,f.all,{secondProducts:f.all.slice(0,3)}),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now}),error=>{
        assert.match(error.message,/Fonte instável/)
        assert.ok(error.report.reconciliacao.archiveBlockedReasons.includes('fonte-instavel-entre-leituras'))
        return true
    })
    assert.deepEqual(await filesSnapshot(f.root),before)
})

for(const restoring of [false,true])test('dry-run de '+(restoring?'restauração':'arquivamento')+' mantém todos os arquivos intactos',async()=>{
    const f=await fixture({archived:restoring}),transport=sourceTransport(f,restoring?f.all:f.all.slice(0,3)),before=await filesSnapshot(f.root)
    const report=await executeUpdate({root:f.root,...transport,dryRun:true,now,automaticArchive:true})
    assert.equal(report.dryRun,true);assert.equal(report.changed,true)
    assert.equal(report[restoring?'restaurados':'arquivados'],1)
    assert.deepEqual(await filesSnapshot(f.root),before)
})

test('colisão de arquivo novo aborta sem sobrescrever imagem, dados ou histórico',async()=>{
    const f=await fixture(),newProduct=product('Vestido Inedito',9)
    const bytes=await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer()
    f.bytesByCode.set(newProduct.codigoFornecedor,bytes)
    const parsed=parseCatalogo(sourceHTML([newProduct,...f.all])),filename=newImagePath(parsed.items[0],await inspectImage(bytes))
    await fs.writeFile(path.join(f.root,filename),Buffer.from('arquivo preexistente da fixture'))
    const transport=sourceTransport(f,[newProduct,...f.all]),before=await filesSnapshot(f.root)
    await assert.rejects(()=>executeUpdate({root:f.root,...transport,now}),error=>{
        assert.equal(error.code,'EEXIST');assert.equal(error.report.changed,false)
        return true
    })
    assert.deepEqual(await filesSnapshot(f.root),before)
})
