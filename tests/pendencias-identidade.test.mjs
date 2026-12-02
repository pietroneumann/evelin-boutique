import test from 'node:test'
import assert from 'node:assert/strict'
import {digest,SOURCE_URL} from '../scripts/catalogo/model.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {buildSourceIdentities} from '../scripts/catalogo/identidades.mjs'
import {reconcileCatalog} from '../scripts/catalogo/reconciliacao.mjs'

const now=new Date('2026-12-01T20:00:00Z')
const category=name=>name.startsWith('Conjunto')?'Conjuntos':name.startsWith('Saia')?'Saias':name.startsWith('Blazer')?'Blazers':name.startsWith('Camisa')?'Camisas':'Vestidos'
const product=(nome,id)=>({nome,identityKey:id,slug:id,codigoFornecedor:null,categoria:category(nome),preco:null,precoRegular:190,precoBlackFriday:null,tamanhos:['P','M'],cores:null,
    novidade:false,blackFriday:false,disponivel:true,entregaRapida:false,descricao:'Descrição sintética para regressão de identidade.',imagem:'assets/imagens/produtos/'+id+'.jpg'})
const item=product=>({nome:product.nome,categoria:product.categoria,codigoFornecedor:null,tamanhos:product.tamanhos,cores:null,descricao:product.descricao,supplierPriceCents:10000,
    imageSha256:digest('source:'+product.identityKey),sourceKey:'fonte:'+product.identityKey,imageUrl:'https://lh3.googleusercontent.com/'+product.identityKey,sharedImage:false,reviewReasons:[]})
function fixture(extras){
    const products=[...['Vestido Âncora Alfa','Vestido Âncora Beta','Vestido Âncora Gama'].map((name,index)=>product(name,'anchor-'+index)),...extras]
    const items=products.map(item)
    const records=products.map((product,index)=>({id:product.identityKey,nome:product.nome,batchIds:[index<3?'atual':'legado'],blackFridayEligible:true,
        evidence:{codigoFornecedor:null,imageSha256:digest(product.imagem),sourceKeys:[items[index].sourceKey],imageUrls:[],sourceImageFingerprints:[{sha256:items[index].imageSha256,sourceKeys:[items[index].sourceKey]}]}}))
    const history={schemaVersion:1,source:{url:SOURCE_URL,validation:{recognizedProducts:items.length,productsWithoutImages:0,structuralFormat:'regressao-pendencias'},
        frontier:createAnchor(products.slice(0,3).map((product,index)=>({...product,productId:product.identityKey,...records[index].evidence,imageSha256:items[index].imageSha256})),{batchId:'atual'})},
        baseline:{productCount:products.length,fastDeliveryIds:[],maxObservedImportSize:20},reconciliation:{automaticArchivingEnabled:false},
        batches:[{id:'legado',legacy:true,productIds:records.slice(3).map(record=>record.id)},{id:'atual',legacy:false,productIds:records.slice(0,3).map(record=>record.id)}],products:records}
    history.sourceIdentities=buildSourceIdentities({products,history,confirmedAt:'2026-11-20T12:00:00Z',runId:'origem-confirmada-anterior'})
    return {products,history,items}
}
const parsed=items=>({items:items.map((item,index)=>({...item,sourceOrder:index})),errors:[],stats:{recognizedProducts:items.length,candidateCount:items.length,productsWithoutImages:0,
    orphanPriceLines:0,productTextBlocks:items.length,imageCount:items.length,sectionCount:1,structuralFormat:'regressao-pendencias'}})
const proof=id=>({id,startedAt:'2026-12-01T19:00:00Z',completedAt:'2026-12-01T19:01:00Z',httpChromeConsistent:true,complete:true,imagesComplete:true})
const run=(state,items=state.items)=>reconcileCatalog({...state,first:parsed(items),second:parsed(items),firstRead:proof('read-1'),secondRead:proof('read-2'),now})

test('duas ocorrências idênticas de Tamy continuam um cadastro com duas posições',()=>{
    const state=fixture([product('Conjunto Tamy','tamy-claro')]),repeated={...state.items[3],sourceKey:'outra-ocorrencia-tamy'}
    const report=run(state,[...state.items,repeated])
    assert.equal(report.counts.present,4)
    assert.equal(report.publicRows.filter(row=>row.nome==='Conjunto Tamy').length,1)
    assert.deepEqual(report.sourceGroups.find(group=>group.nome==='Conjunto Tamy').positions,[4,5])
    assert.equal(report.counts.missingSource,0)
    assert.equal(state.products.length,4)
})

test('duas variantes Tamy confirmadas coexistem com IDs e grupos próprios',()=>{
    const state=fixture([product('Conjunto Tamy','tamy-claro'),product('Conjunto Tamy','tamy-escuro')]),report=run(state)
    assert.equal(report.counts.present,5)
    assert.equal(new Set(report.publicRows.filter(row=>row.nome==='Conjunto Tamy').map(row=>row.id)).size,2)
    assert.notEqual(report.sourceGroups[3].productIds[0],report.sourceGroups[4].productIds[0])
    assert.equal(state.products[3].nome,state.products[4].nome)
})

test('múltiplos Joyce não colidem e fotografia nova sem vínculo não vira cadastro',()=>{
    const state=fixture([product('Blazer Joyce','joyce-a'),product('Blazer Joyce','joyce-b')])
    const unknown={...state.items[3],sourceKey:'joyce-sem-identidade',imageSha256:digest('fotografia-ou-variante-nao-confirmada')}
    const report=run(state,[...state.items,unknown])
    assert.equal(report.counts.present,5)
    assert.equal(report.counts.missingSource,0)
    const unresolved=report.sourceGroups.find(group=>group.sourceKeys.includes(unknown.sourceKey))
    assert.equal(unresolved.status,'ambíguo')
    assert.deepEqual(unresolved.productIds,[])
    assert.equal(state.products.length,5)
})

test('Saia Mayara e Conjunto Mayara preservam obrigatoriamente tipo e identidade',()=>{
    const state=fixture([product('Saia Mayara','saia-mayara'),product('Conjunto Mayara','conjunto-mayara')]),report=run(state)
    assert.equal(report.counts.present,5)
    const saia=report.publicRows.find(row=>row.id==='saia-mayara'),conjunto=report.publicRows.find(row=>row.id==='conjunto-mayara')
    assert.equal(saia.categoria,'Saias');assert.equal(conjunto.categoria,'Conjuntos')
    assert.notEqual(saia.sourceGroupIds[0],conjunto.sourceGroupIds[0])
    assert.ok(report.sourceGroups.every(group=>group.productIds.length<=1))
})

test('dois Conjunto Laura diferentes não são fundidos por nome nem preço',()=>{
    const state=fixture([product('Conjunto Laura','laura-jeans'),product('Conjunto Laura','laura-tweed')]),report=run(state)
    assert.equal(report.counts.present,5)
    assert.equal(report.publicRows.filter(row=>row.nome==='Conjunto Laura').length,2)
    assert.notEqual(report.sourceGroups[3].productIds[0],report.sourceGroups[4].productIds[0])
    assert.equal(report.homonyms.find(row=>row.nome==='Conjunto Laura').productIds.length,2)
})

test('Laura com fotografia diferente e identidade incompleta permanece ambígua',()=>{
    const state=fixture([product('Conjunto Laura','laura-tweed')])
    const unknown={...state.items[3],sourceKey:'laura-jeans-sem-grade',imageSha256:digest('outra-peca-laura'),tamanhos:null,descricao:'Cropped e saia em outro tecido.'}
    const report=run(state,[...state.items,unknown])
    assert.equal(report.counts.missingSource,0)
    assert.equal(report.sourceGroups.find(group=>group.sourceKeys.includes(unknown.sourceKey)).status,'ambíguo')
    assert.equal(state.products.length,4)
})

test('foto compartilhada entre peças diferentes não produz identidade única',()=>{
    const state=fixture([product('Camisa Mayara','camisa-mayara'),product('Saia Mayara','saia-mayara')]),shared=digest('foto-compartilhada-confirmada')
    for(const index of [3,4]){
        state.items[index].imageSha256=shared;state.items[index].sharedImage=true
        state.history.sourceIdentities.identities[index].sourceImages=[{sha256:shared,role:'source',provenance:'foto-documentada-de-duas-pecas'}]
    }
    const report=run(state)
    assert.equal(report.counts.present,5)
    assert.notEqual(report.sourceGroups[3].productIds[0],report.sourceGroups[4].productIds[0])
    assert.notEqual(report.sourceGroups[3].id,report.sourceGroups[4].id)
})
