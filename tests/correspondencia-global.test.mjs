import test from 'node:test'
import assert from 'node:assert/strict'
import {digest,SOURCE_URL} from '../scripts/catalogo/model.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {buildSourceIdentities} from '../scripts/catalogo/identidades.mjs'
import {reconcileCatalog} from '../scripts/catalogo/reconciliacao.mjs'
import {projectIdentityMemory,reconciliationPeriod} from '../scripts/catalogo/correspondencia-global.mjs'
import sharp from 'sharp'
import {fingerprintVisual} from '../scripts/catalogo/impressao-visual.mjs'

const now=new Date('2026-11-30T15:00:00Z')
const category=nome=>nome.startsWith('Camisa')?'Camisas':nome.startsWith('Saia')?'Saias':nome.startsWith('Conjunto')?'Conjuntos':'Vestidos'
const product=(nome,index=0,extra={})=>({nome,identityKey:'id-'+index,slug:'modelo-'+index,codigoFornecedor:null,categoria:category(nome),preco:null,precoRegular:190,precoBlackFriday:null,
    tamanhos:['P','M'],cores:null,novidade:index<3,blackFriday:index>=3,disponivel:true,entregaRapida:false,descricao:'Com zíper. Tecido crepe com elastano.',imagem:'assets/imagens/produtos/modelo-'+index+'.jpg',...extra})
const sourceItem=(p,extra={})=>({nome:p.nome,categoria:p.categoria,codigoFornecedor:p.codigoFornecedor,tamanhos:p.tamanhos,cores:p.cores,descricao:p.descricao,
    supplierPriceCents:10000,imageSha256:digest('fonte-'+p.identityKey),imageUrl:'https://lh3.googleusercontent.com/foto-'+p.identityKey,sourceKey:'fonte:'+p.identityKey,sharedImage:false,reviewReasons:[],...extra})
const parsed=items=>({items:items.map((item,sourceOrder)=>({...item,sourceOrder})),errors:[],stats:{recognizedProducts:items.length,candidateCount:items.length,productsWithoutImages:0,orphanPriceLines:0,productTextBlocks:items.length,imageCount:items.length,sectionCount:1,structuralFormat:'fixture-global'}})
const proof=id=>({id,startedAt:'2026-11-30T14:50:00Z',completedAt:'2026-11-30T14:51:00Z',httpChromeConsistent:true,complete:true,imagesComplete:true})
function fixture(extras=[product('Vestido Alvo',3)],{unresolved=[]}={}){
    const products=[...['Vestido Âncora Alfa','Vestido Âncora Beta','Vestido Âncora Gama'].map((nome,index)=>product(nome,index)),...extras]
    const items=products.map(p=>sourceItem(p))
    const records=products.map((p,index)=>({id:p.identityKey,nome:p.nome,batchIds:[index<3?'atual':'legado'],blackFridayEligible:true,evidence:{codigoFornecedor:p.codigoFornecedor,
        imageSha256:digest('publico-'+p.identityKey),sourceKeys:[items[index].sourceKey],imageUrls:[],...(!unresolved.includes(p.identityKey)?{sourceImageFingerprints:[{sha256:items[index].imageSha256,sourceKeys:[items[index].sourceKey]}]}:{})}}))
    const history={schemaVersion:1,source:{url:SOURCE_URL,validation:{recognizedProducts:items.length,productsWithoutImages:0,structuralFormat:'fixture-global'},
        frontier:createAnchor(products.slice(0,3).map((p,index)=>({...p,productId:p.identityKey,...records[index].evidence,imageSha256:items[index].imageSha256})),{batchId:'atual'})},
        baseline:{productCount:products.length,fastDeliveryIds:[],maxObservedImportSize:20},reconciliation:{automaticArchivingEnabled:false},
        batches:[{id:'legado',legacy:true,productIds:records.slice(3).map(record=>record.id)},{id:'atual',legacy:false,productIds:records.slice(0,3).map(record=>record.id)}],products:records}
    history.sourceIdentities=buildSourceIdentities({products,history,confirmedAt:'2026-11-20T12:00:00Z',runId:'bootstrap-anterior'})
    return {products,history,items}
}
const run=(state,firstItems=state.items,secondItems=firstItems,options={})=>reconcileCatalog({products:state.products,history:state.history,first:parsed(firstItems),second:parsed(secondItems),
    firstRead:proof('leitura-atual-1'),secondRead:proof('leitura-atual-2'),now,...options})
const identity=(state,id='id-3')=>state.history.sourceIdentities.identities.find(identity=>identity.id===id)

test('mapa global produz um dos três estados para cada produto sem alterar entradas',()=>{
    const state=fixture(),before=JSON.stringify(state),report=run(state)
    assert.equal(report.matchingVersion,2);assert.equal(report.publicRows.length,4)
    assert.equal(report.counts.present,4);assert.equal(report.counts.publicAmbiguous,0);assert.equal(report.counts.confirmedAbsent,0)
    assert.ok(report.publicRows.every(row=>row.threeState==='PRESENTE'))
    assert.equal(JSON.stringify(state),before)
    assert.ok(report.publicRows.every(row=>row.evidenceDetails.length&&row.score>0))
})

test('um grupo da fonte não é reivindicado por dois homônimos com provas equivalentes',()=>{
    const state=fixture([product('Vestido Aurora',3),product('Vestido Aurora',4)]),shared=state.items[3].imageSha256
    state.items[4].imageSha256=shared
    identity(state,'id-4').sourceImages=[{sha256:shared,role:'source',provenance:'prova-sintetica'}]
    const report=run(state,[...state.items.slice(0,4)])
    assert.equal(report.counts.present,3)
    assert.equal(report.publicRows.filter(row=>['id-3','id-4'].includes(row.id)&&row.threeState==='AMBIGUO').length,2)
    assert.ok(report.sourceGroups.every(group=>group.productIds.length<=1))
    assert.equal(report.sourceGroups.at(-1).productIds.length,0)
})

test('homônimos com fotografias de origem distintas permanecem em identidades separadas',()=>{
    const state=fixture([product('Vestido Aurora',3),product('Vestido Aurora',4)]),report=run(state)
    assert.equal(report.counts.present,5);assert.equal(report.homonyms.length,1)
    assert.equal(new Set(report.homonyms[0].productIds).size,2)
    assert.notEqual(report.sourceGroups[3].productIds[0],report.sourceGroups[4].productIds[0])
})

test('mesma fotografia em Camisa e Saia mantém dois grupos e dois produtos',()=>{
    const state=fixture([product('Camisa Maisa',3),product('Saia Rafaela',4)]),shared=digest('foto-compartilhada')
    for(const index of [3,4]){
        state.items[index].imageSha256=shared;state.items[index].sharedImage=true
        identity(state,'id-'+index).sourceImages=[{sha256:shared,role:'source',provenance:'original-compartilhado'}]
    }
    const report=run(state)
    assert.equal(report.counts.present,5)
    assert.notEqual(report.sourceGroups[3].id,report.sourceGroups[4].id)
    assert.notEqual(report.sourceGroups[3].productIds[0],report.sourceGroups[4].productIds[0])
})

test('foto nova pode manter identidade por referência, nome, descrição e tamanhos confirmados',()=>{
    const state=fixture([product('Vestido Referenciado',3,{codigoFornecedor:'00123'})]),fresh=digest('fotografia-atualizada')
    const items=state.items.map((item,index)=>index===3?{...item,imageSha256:fresh}:item)
    const report=run(state,items)
    assert.equal(report.publicRows.at(-1).threeState,'PRESENTE')
    assert.ok(report.publicRows.at(-1).evidence.includes('referencia-oficial'))
    assert.ok(report.publicRows.at(-1).evidence.includes('descricao-essencial'))
    assert.ok(report.publicRows.at(-1).evidence.includes('tamanhos'))
    assert.equal(report.publicRows.at(-1).id,'id-3')
    const projected=report.projectedIdentityMap.identities.find(identity=>identity.id==='id-3')
    assert.ok(projected.sourceImages.some(image=>image.sha256===fresh))
    assert.ok(projected.sourceImages.some(image=>image.sha256===state.items[3].imageSha256))
    assert.equal(projected.establishedRun,'bootstrap-anterior')
})

test('legado com fotografia pública idêntica confirmada nas duas leituras ganha origem sem mudar ID',()=>{
    const state=fixture([product('Vestido Legado',3)],{unresolved:['id-3']})
    const current={...state.items[3],imageSha256:state.history.products[3].evidence.imageSha256}
    const report=run(state,[...state.items.slice(0,3),current])
    const projected=report.projectedIdentityMap.identities.find(identity=>identity.id==='id-3')
    assert.equal(report.publicRows.at(-1).threeState,'PRESENTE')
    assert.equal(projected.id,'id-3');assert.equal(projected.sourceIdentityStatus,'strong')
    assert.equal(projected.establishedRun,'leitura-atual-1')
    assert.ok(projected.sourceImages.some(image=>image.sha256===current.imageSha256))
    assert.equal(identity(state).sourceIdentityStatus,'legacy-unresolved')
    assert.equal(report.projectedIdentityMap.counts.strong,4)
    assert.equal(report.projectedIdentityMap.counts.legacyUnresolved,0)
})

test('referência e título não bastam para foto nova com descrição ou grade divergente',()=>{
    for(const changed of [{descricao:'Sem zíper. Outro tecido.'},{tamanhos:['GG']}]){
        const state=fixture([product('Vestido Referenciado',3,{codigoFornecedor:'00123'})])
        const items=state.items.map((item,index)=>index===3?{...item,imageSha256:digest('foto-nova'),...changed}:item)
        const report=run(state,items)
        assert.equal(report.publicRows.at(-1).threeState,'AMBIGUO')
        assert.equal(report.counts.confirmedAbsent,0)
    }
})

test('foto nova sem referência não é presumida equivalente por título e metadados',()=>{
    const state=fixture(),items=state.items.map((item,index)=>index===3?{...item,imageSha256:digest('outra-aparencia')}:item)
    const report=run(state,items)
    assert.equal(report.publicRows.at(-1).threeState,'AMBIGUO')
    assert.ok(report.publicRows.at(-1).reasonCategories.includes('imagem-mudou'))
    assert.equal(report.counts.confirmedAbsent,0)
})

test('fotografias adicionais previamente confirmadas não criam variantes ou duplicatas',()=>{
    const state=fixture(),extra=sourceItem(state.products[3],{sourceKey:'foto-adicional',imageSha256:digest('foto-costas-confirmada')})
    identity(state).sourceImages.push({sha256:extra.imageSha256,role:'alternative',provenance:'revisao-anterior'})
    const report=run(state,[...state.items,extra])
    assert.equal(report.counts.present,4);assert.equal(report.publicRows.at(-1).sourceGroupIds.length,2)
    assert.equal(report.counts.missingSource,0)
    assert.ok(report.sourceGroups.slice(3).every(group=>group.productIds[0]==='id-3'))
})

test('fotografia distinta desconhecida pode ser variante e permanece para revisão',()=>{
    const state=fixture([product('Conjunto Pamela',3)]),extra=sourceItem(state.products[3],{sourceKey:'possivel-variante',imageSha256:digest('outra-variante')})
    const report=run(state,[...state.items,extra])
    assert.equal(report.counts.present,4);assert.equal(report.counts.missingSource,0)
    const group=report.sourceGroups.find(group=>group.sourceKeys.includes(extra.sourceKey))
    assert.equal(group.status,'ambíguo');assert.equal(group.classification,'foto-adicional-ou-variante');assert.deepEqual(group.productIds,[])
})

test('identidade preexistente não encontrada em duas fontes saudáveis gera ausência confirmada sem retirada',()=>{
    const state=fixture(),report=run(state,state.items.slice(0,3),undefined,{allowArchive:true})
    assert.equal(report.counts.confirmedAbsent,1);assert.equal(report.publicRows.at(-1).threeState,'AUSENTE_CONFIRMADO')
    assert.equal(report.publicRows.at(-1).projectedTemporal.missingRuns,1)
    assert.equal(report.automaticArchivingEnabled,false);assert.equal(report.allowArchive,false);assert.equal(report.safety.safeToArchive,false)
    assert.deepEqual(report.planned.archives,[]);assert.equal(state.products.length,4)
})

test('identidade criada na própria execução não pode confirmar ausência',()=>{
    const state=fixture(),known=identity(state)
    known.establishedAt=proof('leitura-atual-1').startedAt;known.establishedRun='leitura-atual-1'
    const report=run(state,state.items.slice(0,3))
    assert.equal(report.counts.confirmedAbsent,0);assert.equal(report.publicRows.at(-1).threeState,'AMBIGUO')
    assert.equal(report.publicRows.at(-1).projectedTemporal.missingRuns,0)
})

test('legacy-unresolved continua público e não pode ser considerado ausente',()=>{
    const state=fixture([product('Vestido Legado',3)],{unresolved:['id-3']})
    const report=run(state,state.items.slice(0,3))
    assert.equal(report.identityCounts.legacyUnresolved,1)
    assert.equal(report.publicRows.at(-1).threeState,'AMBIGUO')
    assert.ok(report.publicRows.at(-1).reasonCategories.includes('produto-legado'))
    assert.equal(report.counts.confirmedAbsent,0);assert.deepEqual(report.planned.archives,[])
})

test('fonte parcial ou diferença entre as leituras impede confirmar ausência e avançar missingRuns',()=>{
    const state=fixture(),known=identity(state)
    known.missingSince='2026-11-20T12:00:00Z';known.missingRuns=1
    const first=parsed(state.items.slice(0,3)),second=parsed(state.items.slice(0,3))
    for(const parsed of [first,second])parsed.errors=[{code:'PARSE_ORPHAN_PRICE_LINE',sourceKey:'bloco-orfa'}]
    const partial=reconcileCatalog({products:state.products,history:state.history,first,second,firstRead:{...proof('1'),complete:false},secondRead:{...proof('2'),complete:false},now})
    assert.equal(partial.counts.confirmedAbsent,0);assert.equal(partial.publicRows.at(-1).threeState,'AMBIGUO')
    assert.equal(partial.projectedIdentityMap.identities.at(-1).missingRuns,1)
    const unstable=run(state,state.items.slice(0,3),state.items)
    assert.equal(unstable.counts.confirmedAbsent,0);assert.equal(unstable.publicRows.at(-1).threeState,'AMBIGUO')
})

test('grupos de fonte sem relação plausível são separados dos relevantes e das ambiguidades',()=>{
    const state=fixture(),extra=sourceItem(product('Vestido Solsticio Longo',7))
    const report=run(state,[...state.items,extra])
    assert.equal(report.counts.sourceGroups,5);assert.equal(report.counts.sourceRelevantGroups,4)
    assert.equal(report.counts.sourceUnrelatedGroups,1);assert.equal(report.counts.missingSource,1)
    assert.equal(report.missingSource[0].nome,extra.nome)
    assert.equal(report.products,undefined)
})

test('reavaliação dos antigos sem correspondência conserva cada ID e os três estados',()=>{
    const state=fixture([product('Vestido Presente',3),product('Vestido Ausente',4),product('Vestido Legado',5)],{unresolved:['id-5']})
    state.history.reconciliation.baselineUnmatchedProductIds=['id-3','id-4','id-5']
    const report=run(state,state.items.slice(0,4))
    assert.deepEqual(report.previousUnmatched.map(row=>[row.id,row.threeState]),[['id-3','PRESENTE'],['id-4','AUSENTE_CONFIRMADO'],['id-5','AMBIGUO']])
})

test('missingRuns é idempotente por execução e por período semanal de São Paulo',()=>{
    const state=fixture(),map=state.history.sourceIdentities,rows=[{id:'id-3',threeState:'AUSENTE_CONFIRMADO'}]
    const first=projectIdentityMemory({map,rows,now:new Date('2026-11-27T12:00:00Z'),runId:'sexta-1',sourceHealthy:true})
    const repeated=projectIdentityMemory({map:first,rows,now:new Date('2026-11-27T13:00:00Z'),runId:'sexta-1',sourceHealthy:true})
    const sameWeek=projectIdentityMemory({map:repeated,rows,now:new Date('2026-11-30T12:00:00Z'),runId:'manual-mesma-semana',sourceHealthy:true})
    assert.equal(first.identities.at(-1).missingRuns,1);assert.equal(repeated.identities.at(-1).missingRuns,1);assert.equal(sameWeek.identities.at(-1).missingRuns,1)
    const next=projectIdentityMemory({map:sameWeek,rows,now:new Date('2026-12-04T12:00:00Z'),runId:'sexta-2',sourceHealthy:true})
    assert.equal(next.identities.at(-1).missingRuns,2)
    assert.equal(next.identities.at(-1).missingSince,'2026-11-27T12:00:00.000Z')
    assert.equal(map.identities.at(-1).missingRuns,0)
})

test('reprocessamento de semana anterior não regride nem duplica memória temporal',()=>{
    const state=fixture(),map=state.history.sourceIdentities,known=identity(state)
    Object.assign(known,{lastSeenAt:'2026-11-27T12:00:00Z',lastSeenRun:'presenca-anterior',missingSince:'2026-12-04T12:00:00Z',missingRuns:2,lastMissingRun:'sexta-mais-recente',lastMissingPeriod:'2026-12-11'})
    const oldMissing=projectIdentityMemory({map,rows:[{id:'id-3',threeState:'AUSENTE_CONFIRMADO'}],now:new Date('2026-12-04T13:00:00Z'),runId:'reprocessamento-antigo',sourceHealthy:true})
    assert.deepEqual(oldMissing,map)
    const oldPresence=projectIdentityMemory({map,rows:[{id:'id-3',threeState:'PRESENTE'}],now:new Date('2026-11-20T12:00:00Z'),runId:'presenca-antiga',sourceHealthy:true})
    assert.deepEqual(oldPresence,map)
})

test('presença atualiza lastSeen e zera ausência anterior; ambiguidade ou fonte ruim não avançam memória',()=>{
    const state=fixture(),map=state.history.sourceIdentities,known=identity(state)
    Object.assign(known,{missingSince:'2026-11-20T12:00:00Z',missingRuns:2,lastMissingRun:'anterior',lastMissingPeriod:'2026-11-20'})
    const ambiguous=projectIdentityMemory({map,rows:[{id:'id-3',threeState:'AMBIGUO'}],now,runId:'atual',sourceHealthy:true})
    assert.equal(ambiguous.identities.at(-1).missingRuns,2)
    const partial=projectIdentityMemory({map,rows:[{id:'id-3',threeState:'PRESENTE'}],now,runId:'atual',sourceHealthy:false})
    assert.deepEqual(partial,map)
    const present=projectIdentityMemory({map,rows:[{id:'id-3',threeState:'PRESENTE'}],now,runId:'atual',sourceHealthy:true}).identities.at(-1)
    assert.equal(present.lastSeenAt,now.toISOString());assert.equal(present.lastSeenRun,'atual')
    assert.equal(present.missingSince,null);assert.equal(present.missingRuns,0);assert.equal(present.lastMissingRun,null)
})

test('o período semanal usa meia-noite de sexta em São Paulo, não UTC',()=>{
    assert.equal(reconciliationPeriod(new Date('2026-12-04T02:59:59Z')),'2026-11-27')
    assert.equal(reconciliationPeriod(new Date('2026-12-04T03:00:00Z')),'2026-12-04')
})

test('diagnóstico explicável não inclui preço-base ou URL temporária no mapa e na projeção',()=>{
    const state=fixture(),before=JSON.stringify(state.history.sourceIdentities),report=run(state)
    assert.ok(!/supplierPriceCents|precoBase|https?:\/\//u.test(JSON.stringify(report)))
    assert.equal(JSON.stringify(state.history.sourceIdentities),before)
})

test('atribuição a outro cadastro não apaga referência plausível de um legado',()=>{
    const state=fixture([product('Vestido Aurora',3,{codigoFornecedor:'00123'}),product('Vestido Aurora',4,{codigoFornecedor:'00123'})])
    const first=identity(state,'id-3'),second=identity(state,'id-4')
    first.references=['00123'];second.references=['00123']
    second.sourceImages=[];second.publicImageHashes=[]
    const report=run(state,state.items.slice(0,4))
    assert.equal(report.publicRows.find(row=>row.id==='id-3').threeState,'PRESENTE')
    assert.equal(report.publicRows.find(row=>row.id==='id-4').threeState,'AMBIGUO')
    assert.equal(report.counts.confirmedAbsent,0)
})

test('mesma foto e referência com metadados divergentes não são fundidas silenciosamente',()=>{
    const state=fixture([product('Vestido Referenciado',3,{codigoFornecedor:'00123'})])
    const conflicting={...state.items[3],sourceKey:'outro-bloco-com-mesma-foto',tamanhos:['GG'],descricao:'Sem zíper. Outro acabamento.'}
    const report=run(state,[...state.items,conflicting])
    assert.equal(report.publicRows.find(row=>row.id==='id-3').threeState,'AMBIGUO')
    assert.ok(report.sourceGroups.some(group=>group.status==='ambíguo'))
})

test('fotografia com metadados diferentes e pixels integrais iguais confirma identidade com tipo e nome',async()=>{
    const state=fixture(),pixels=Buffer.alloc(256*256*3,100),raw={width:256,height:256,channels:3}
    const [before,after]=await Promise.all([
        sharp(pixels,{raw}).withMetadata({density:72}).png({compressionLevel:0}).toBuffer(),
        sharp(pixels,{raw}).withMetadata({density:144}).png({compressionLevel:9}).toBuffer(),
    ])
    assert.notEqual(digest(before),digest(after))
    const [known,actual]=await Promise.all([fingerprintVisual(before),fingerprintVisual(after)])
    assert.equal(known.decodedPixelSha256,actual.decodedPixelSha256)
    identity(state).sourceImages=[{sha256:digest(before),visual:known,role:'source',provenance:'controle-rgb-integral'}]
    const item={...state.items[3],imageSha256:digest(after),imageVisual:actual}
    const report=run(state,[...state.items.slice(0,3),item])
    assert.equal(report.publicRows.at(-1).threeState,'PRESENTE')
    assert.ok(report.publicRows.at(-1).evidence.includes('fotografia-normalizada-exatamente-igual-e-metadados'))
})

test('um pixel diferente não confirma identidade mesmo quando a grade visual reduzida coincide',async()=>{
    const state=fixture(),pixels=Buffer.alloc(512*512*3,100),altered=Buffer.from(pixels),raw={width:512,height:512,channels:3}
    altered[(256*512+256)*3]=101
    const [before,after]=await Promise.all([sharp(pixels,{raw}).png().toBuffer(),sharp(altered,{raw}).png().toBuffer()])
    const [known,actual]=await Promise.all([fingerprintVisual(before),fingerprintVisual(after)])
    assert.equal(known.gridRGBbase64,actual.gridRGBbase64)
    assert.notEqual(known.decodedPixelSha256,actual.decodedPixelSha256)
    identity(state).sourceImages=[{sha256:digest(before),visual:known,role:'source',provenance:'controle-rgb-integral'}]
    const report=run(state,[...state.items.slice(0,3),{...state.items[3],imageSha256:digest(after),imageVisual:actual}])
    assert.equal(report.publicRows.at(-1).threeState,'AMBIGUO')
    assert.ok(!report.publicRows.at(-1).evidence?.includes('fotografia-normalizada-exatamente-igual-e-metadados'))
})
