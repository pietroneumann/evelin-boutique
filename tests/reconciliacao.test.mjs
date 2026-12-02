import test from 'node:test'
import assert from 'node:assert/strict'
import {SOURCE_URL,digest,productId,productSlug} from '../scripts/catalogo/model.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {reconcileCatalog,applyReconciliation,archivePolicy} from '../scripts/catalogo/reconciliacao.mjs'

const now=new Date('2026-11-29T12:00:00Z')
const type=name=>name.startsWith('Conjunto')?'Conjuntos':name.startsWith('Blusa')?'Blusas':name.startsWith('Saia')?'Saias':'Vestidos'
const slug=name=>name.toLowerCase().replaceAll(' ','-')
function product(name,variant='a'){
 return {nome:name,categoria:type(name),codigoFornecedor:null,preco:null,precoRegular:190,precoBlackFriday:null,tamanhos:['P','M'],cores:null,novidade:false,blackFriday:true,disponivel:true,entregaRapida:false,descricao:'Descrição sintética confirmada',imagem:'assets/imagens/produtos/'+slug(name)+'-'+variant+'.jpg'}
}
function item(p,{sha=digest(p.imagem),sourceKey='fonte:'+p.imagem,...overrides}={}){
 return {nome:p.nome,categoria:p.categoria,codigoFornecedor:p.codigoFornecedor,tamanhos:p.tamanhos,cores:p.cores,descricao:p.descricao,supplierPriceCents:10000,imageSha256:sha,imageUrl:'https://lh3.googleusercontent.com/'+sha,sourceKey,sharedImage:false,reviewReasons:[],...overrides}
}
function parsed(items){
 return {items:items.map((p,sourceOrder)=>({...p,sourceOrder})),errors:[],stats:{recognizedProducts:items.length,productsWithoutImages:0,orphanPriceLines:0,candidateCount:items.length,productTextBlocks:items.length,imageCount:items.length,sectionCount:1,structuralFormat:'fixture-confirmada'}}
}
function fixture(extras=[product('Vestido Alvo')]){
 const anchors=['Vestido Âncora A','Vestido Âncora B','Vestido Âncora C'].map(name=>({...product(name),novidade:true,blackFriday:false}))
 const products=[...anchors,...extras]
 const items=products.map(p=>item(p))
 const records=products.map((p,index)=>({id:productId(p,products),nome:p.nome,batchIds:[index<3?'atual':'legado'],blackFridayEligible:true,lastSeenAt:null,evidence:{codigoFornecedor:null,sourceKeys:[items[index].sourceKey],imageUrls:[],imageSha256:items[index].imageSha256,sourceImageFingerprints:[{sha256:items[index].imageSha256,sourceKeys:[items[index].sourceKey]}]}}))
 const history={schemaVersion:1,source:{url:SOURCE_URL,validation:{recognizedProducts:items.length,productsWithoutImages:0,structuralFormat:'fixture-confirmada'},frontier:createAnchor(anchors.map((p,index)=>({...p,productId:records[index].id,sourceKeys:[items[index].sourceKey],imageSha256:items[index].imageSha256})),{batchId:'atual'})},baseline:{productCount:products.length,fastDeliveryIds:[],maxObservedImportSize:20},batches:[{id:'legado',legacy:true,productIds:records.slice(3).map(r=>r.id)},{id:'atual',legacy:false,productIds:records.slice(0,3).map(r=>r.id)}],products:records}
 return {products,history,items}
}
const proof=id=>({id,startedAt:'2026-11-29T11:00:00Z',completedAt:'2026-11-29T11:01:00Z',httpChromeConsistent:true,complete:true,imagesComplete:true})
function reconcile(state,firstItems=state.items,secondItems=firstItems,options={}){
 return reconcileCatalog({...state,first:parsed(firstItems),second:parsed(secondItems),firstRead:proof('leitura-1'),secondRead:proof('leitura-2'),now,...options})
}

test('produto presente nas duas leituras permanece público sem alterar histórico',()=>{
 const state=fixture(),report=reconcile(state,state.items,state.items,{allowArchive:true})
 assert.equal(report.present.length,4);assert.equal(report.archiveCandidates.length,0)
 const result=applyReconciliation({...state,reconciliation:report,now,archive:true})
 assert.equal(result.changed,false);assert.equal(result.products,state.products);assert.equal(result.history,state.history)
})

test('código repetido não presume que uma fotografia desconhecida seja alternativa',()=>{
 const state=fixture(),product=state.products.at(-1)
 product.identityKey=state.history.products.at(-1).id
 product.codigoFornecedor='007'
 state.history.products.at(-1).evidence.codigoFornecedor='007'
 state.items.at(-1).codigoFornecedor='007'
 const other={...state.items.at(-1),sourceKey:'foto-desconhecida',imageSha256:digest('outro visual com mesma referencia')}
 const report=reconcile(state,[...state.items,other])
 assert.equal(report.present.length,4)
 assert.ok(report.ambiguous.some(row=>row.scope==='source'&&row.sourceKeys.includes(other.sourceKey)))
 assert.equal(report.missingSource.length,0)
})

test('ausência em somente uma leitura não permite retirada',()=>{
 const state=fixture(),report=reconcile(state,state.items.slice(0,3),state.items,{allowArchive:true})
 assert.equal(report.archiveCandidates.length,0)
 assert.ok(report.archiveBlockedReasons.includes('fonte-instavel-entre-leituras'))
 assert.throws(()=>applyReconciliation({...state,reconciliation:report,now,archive:true}),/insegura/)
})

test('ausência nas duas leituras completas vira candidato, sem arquivar por padrão',()=>{
 const state=fixture(),report=reconcile(state,state.items.slice(0,3))
 assert.equal(report.absentPublic.length,1);assert.equal(report.archiveCandidates.length,1)
 assert.equal(report.archiveCandidates[0].lastSeenAt,null)
 const result=applyReconciliation({...state,reconciliation:report,now})
 assert.equal(result.changed,false);assert.equal(state.products.length,4)
 assert.throws(()=>applyReconciliation({...state,reconciliation:report,now,archive:true}),/não autorizado/)
})

test('arquivamento autorizado guarda snapshot, ID, slug e as duas evidências de leitura',()=>{
 const state=fixture(),report=reconcile(state,state.items.slice(0,3),state.items.slice(0,3),{allowArchive:true})
 const id=productId(state.products[3],state.products),oldSlug=productSlug(state.products[3],state.products)
 const result=applyReconciliation({...state,reconciliation:report,now,archive:true})
 assert.equal(result.products.length,3);assert.equal(result.archived[0].id,id)
 const record=result.history.products.find(record=>record.id===id)
 assert.equal(record.archiveReason,'ausente-na-fonte');assert.equal(record.archivedAt,now.toISOString())
 assert.equal(record.snapshot.identityKey,id);assert.equal(record.snapshot.slug,oldSlug)
 assert.equal(record.snapshot.imagem,state.products[3].imagem);assert.equal(record.archiveEvidence.readings.length,2)
 assert.equal(record.archiveEvidence.lastSeenAt,null)
 assert.equal(state.history.products[3].archivedAt,undefined)
})

test('fonte parcial conserva propostas, mas nenhuma retirada é elegível',()=>{
 const state=fixture(),first=parsed(state.items.slice(0,3)),second=structuredClone(first)
 first.errors=[{code:'PARSE_ORPHAN_PRICE'}];second.errors=[{code:'PARSE_ORPHAN_PRICE'}]
 const report=reconcileCatalog({...state,first,second,firstRead:{...proof('1'),complete:false},secondRead:{...proof('2'),complete:false},now,allowArchive:true})
 assert.equal(report.proposedArchiveCandidates.length,1);assert.equal(report.archiveCandidates.length,0)
 assert.ok(report.archiveBlockedReasons.includes('fonte-parcial-ou-parsing-incompleto'))
 assert.throws(()=>applyReconciliation({...state,reconciliation:report,now,archive:true}),/insegura/)
})

test('âncora ausente bloqueia todas as remoções',()=>{
 const state=fixture(),report=reconcile(state,state.items.slice(3),state.items.slice(3),{allowArchive:true})
 assert.ok(report.archiveBlockedReasons.includes('ancora-nao-reconhecida'))
 assert.equal(report.archiveCandidates.length,0)
})

test('retirada acima do orçamento histórico aborta sem aplicar subconjunto',()=>{
 const state=fixture([product('Vestido Alvo A'),product('Vestido Alvo B')])
 const report=reconcile(state,state.items.slice(0,3),state.items.slice(0,3),{allowArchive:true})
 assert.equal(report.archiveCandidates.length,2);assert.equal(report.safety.policy.limit,1)
 assert.equal(report.safety.massRemovalBlocked,true)
 assert.throws(()=>applyReconciliation({...state,reconciliation:report,now,archive:true}),/insegura/)
 assert.equal(state.products.length,5)
})

test('limite inicial se baseia em histórico zero e teto de 1%, sem inventar eventos',()=>{
 const state=fixture(),products=Array.from({length:409},(_,index)=>product('Vestido '+index))
 const initial=archivePolicy(products,state.history)
 assert.equal(initial.percentageLimit,4);assert.equal(initial.historicalMaximum,0);assert.equal(initial.limit,1)
 const history=structuredClone(state.history);history.reconciliation={archiveEvents:[{confirmed:true,productIds:['a','b']} ]}
 assert.equal(archivePolicy(products,history).limit,2)
 history.reconciliation.archivePolicy={maxAutomaticArchiveCount:99}
 assert.equal(archivePolicy(products,history).limit,4)
})

test('produto arquivado reaparece e restaura o mesmo ID, link e imagem',()=>{
 const state=fixture(),original=state.products[3],id=productId(original,state.products),oldSlug=productSlug(original,state.products)
 const record=state.history.products[3]
 record.archivedAt='2026-11-28T12:00:00Z';record.archiveReason='ausente-na-fonte';record.status='archived';record.publicSlug=oldSlug
 record.snapshot={...original,identityKey:id,slug:oldSlug}
 const active={...state,products:state.products.slice(0,3)}
 const report=reconcile(active,state.items,state.items,{allowRestore:true})
 assert.equal(report.restoreCandidates.length,1)
 const result=applyReconciliation({...active,reconciliation:report,now,restore:true})
 assert.equal(result.restored[0].id,id);assert.equal(result.products.length,4)
 const restored=result.products.at(-1)
 assert.equal(restored.identityKey,id);assert.equal(restored.slug,oldSlug);assert.equal(restored.imagem,original.imagem)
 assert.equal(result.history.products[3].archivedAt,null);assert.equal(result.history.products[3].restoredAt,now.toISOString())
})

test('homônimos com fotografias diferentes e confirmadas permanecem separados',()=>{
 const state=fixture([product('Vestido Aurora','a'),product('Vestido Aurora','b')]),report=reconcile(state)
 assert.equal(report.present.length,5);assert.equal(report.homonyms.length,1)
 assert.equal(new Set(report.homonyms[0].productIds).size,2)
 assert.equal(report.missingSource.length,0)
})

test('duas peças compartilhando fotografia não são mescladas por hash',()=>{
 const state=fixture([product('Blusa Compartilhada'),product('Saia Compartilhada')]),sha=digest('foto compartilhada')
 for(const index of [3,4]){
  state.items[index].imageSha256=sha;state.items[index].sharedImage=true
  state.history.products[index].evidence.imageSha256=sha
  state.history.products[index].evidence.sourceImageFingerprints=[{sha256:sha,sourceKeys:[state.items[index].sourceKey]}]
 }
 const report=reconcile(state)
 assert.equal(report.present.length,5);assert.notEqual(report.sourceRows[3].productIds[0],report.sourceRows[4].productIds[0])
})

test('mesmo hash e preço com outro nome ou tipo não prova identidade',()=>{
 const state=fixture(),changed=[...state.items.slice(0,3),{...state.items[3],nome:'Blusa Diferente',categoria:'Blusas'}]
 const report=reconcile(state,changed)
 assert.equal(report.present.length,3);assert.equal(report.missingSource.length,1)
 assert.equal(report.missingSource[0].nome,'Blusa Diferente')
})

test('foto alternativa historicamente confirmada corresponde a um único produto',()=>{
 const state=fixture([product('Conjunto Mikaelly')]),second=item(state.products[3],{sha:digest('foto-verso'),sourceKey:'foto-verso'})
 state.history.products[3].evidence.occurrences=[{sourceKey:state.items[3].sourceKey,imageSha256:state.items[3].imageSha256,role:'primary'},{sourceKey:second.sourceKey,imageSha256:second.imageSha256,role:'alternative'}]
 const report=reconcile(state,[...state.items,second])
 assert.equal(report.present.length,4);assert.equal(report.missingSource.length,0)
 assert.equal(report.present.find(row=>row.nome==='Conjunto Mikaelly').positions.length,2)
})

test('foto desconhecida do mesmo nome não é presumida alternativa nem variante',()=>{
 const state=fixture([product('Conjunto Pamela')]),second=item(state.products[3],{sha:digest('outra foto ainda não analisada'),sourceKey:'pamela-outra'})
 const report=reconcile(state,[...state.items,second])
 assert.equal(report.present.length,4);assert.equal(report.missingSource.length,0)
 assert.ok(report.ambiguous.some(row=>row.scope==='source'&&row.nome==='Conjunto Pamela'))
})

test('variante visual confirmada explicitamente é identificada como cadastro faltante',()=>{
 const state=fixture([product('Conjunto Pamela')]),second=item(state.products[3],{sha:digest('outra variante confirmada'),sourceKey:'pamela-variante',variantConfirmed:true})
 const report=reconcile(state,[...state.items,second])
 assert.equal(report.missingSource.length,1);assert.equal(report.missingSource[0].variant,true)
 assert.equal(report.counts.missingVariants,1)
})

test('Pamela com duas variantes confirmadas possui duas correspondências públicas',()=>{
 const state=fixture([product('Conjunto Pamela','a'),product('Conjunto Pamela','b')])
 for(const index of [3,4])state.history.products[index].evidence.occurrences=[{sourceKey:state.items[index].sourceKey,imageSha256:state.items[index].imageSha256,role:'primary'}]
 const report=reconcile(state)
 const rows=report.present.filter(row=>row.nome==='Conjunto Pamela')
 assert.equal(rows.length,2);assert.equal(new Set(rows.map(row=>row.id)).size,2)
})

test('uma variante conhecida não mascara a ausência da outra variante já separada',()=>{
 const state=fixture([product('Conjunto Pamela','a'),product('Conjunto Pamela','b')])
 const items=state.items.filter((_,index)=>index!==4)
 const report=reconcile(state,items,items,{allowArchive:true})
 assert.equal(report.present.filter(row=>row.nome==='Conjunto Pamela').length,1)
 assert.equal(report.absentPublic.length,1)
 assert.equal(report.archiveCandidates[0].id,state.history.products[4].id)
})

test('categoria divergente com tipo e foto correspondentes exige revisão em vez de retirada',()=>{
 const state=fixture(),items=state.items.map((source,index)=>index===3?{...source,categoria:'Outros'}:source)
 const report=reconcile(state,items)
 assert.equal(report.absentPublic.length,0)
 assert.ok(report.ambiguous.some(row=>row.scope==='public'&&row.nome==='Vestido Alvo'))
})

test('decisão explícita de ocorrência impede herdar fingerprint de outra variante',()=>{
 const state=fixture([product('Conjunto Pamela')]),other=item(state.products[3],{sha:digest('variante excluída'),sourceKey:'pamela-excluida'})
 state.history.products[3].evidence.sourceImageFingerprints.push({sha256:other.imageSha256,sourceKeys:[other.sourceKey]})
 state.history.products[3].evidence.imageSha256Alternatives=[other.imageSha256]
 state.history.products[3].evidence.occurrences=[{sourceKey:state.items[3].sourceKey,imageSha256:state.items[3].imageSha256,role:'primary'},{sourceKey:other.sourceKey,imageSha256:other.imageSha256,role:'other-variant'}]
 const report=reconcile(state,[...state.items,other])
 assert.equal(report.present.find(row=>row.nome==='Conjunto Pamela').positions.length,1)
 assert.ok(report.ambiguous.some(row=>row.scope==='source'&&row.sourceKey===other.sourceKey))
})

test('histórico sem código ou fingerprint de origem não permite concluir ausência',()=>{
 const state=fixture();state.history.products[3].evidence.sourceImageFingerprints=[]
 const report=reconcile(state,state.items.slice(0,3))
 assert.equal(report.absentPublic.length,0);assert.equal(report.archiveCandidates.length,0)
 assert.ok(report.ambiguous.some(row=>row.reason==='historico-sem-identidade-da-fonte-suficiente'))
})

test('imagens divergentes ou incompletas bloqueiam retiradas mesmo com texto estável',()=>{
 const state=fixture(),first=state.items.slice(0,3),second=structuredClone(first)
 second[0].imageSha256=digest('foto alterada')
 const changed=reconcile(state,first,second,{allowArchive:true})
 assert.ok(changed.archiveBlockedReasons.includes('fonte-instavel-entre-leituras'))
 const missing=structuredClone(first);delete missing[0].imageSha256
 const incomplete=reconcile(state,missing,missing,{allowArchive:true})
 assert.ok(incomplete.archiveBlockedReasons.includes('fingerprints-da-fonte-incompletos'))
})

test('ambiguidade crítica de identidade na fonte bloqueia retirada de outros produtos',()=>{
 const state=fixture(),items=state.items.slice(0,3).map((source,index)=>index===2?{...source,reviewReasons:['FIELD_AMBIGUOUS_NAME_PRICE']}:source)
 const report=reconcile(state,items,items,{allowArchive:true})
 assert.equal(report.proposedArchiveCandidates.length,1);assert.equal(report.archiveCandidates.length,0)
 assert.ok(report.archiveBlockedReasons.includes('identidade-critica-ambigua-na-fonte'))
})

test('diferenca pequena de grafia protege de uma retirada automática',()=>{
 const state=fixture(),items=state.items.map((source,index)=>index===3?{...source,nome:'Vestido Álvoo',imageSha256:digest('imagem diferente')}:source)
 const report=reconcile(state,items)
 assert.equal(report.absentPublic.length,0);assert.ok(report.ambiguous.some(row=>row.scope==='public'&&row.nome==='Vestido Alvo'))
})

test('identidade oficial preserva código com zeros sem depender de uma foto',()=>{
 const state=fixture();state.products[3].codigoFornecedor='000123';state.history.products[3].evidence.codigoFornecedor='000123'
 // O ID da fixture é conservado no registro, como ocorre com identityKey persistido.
 state.products[3].identityKey=state.history.products[3].id
 const items=state.items.map((source,index)=>index===3?{...source,codigoFornecedor:'000123',imageSha256:digest('foto atual diferente')}:source)
 const report=reconcile(state,items)
 assert.equal(report.present.length,4);assert.ok(report.present.at(-1).evidence.includes('referencia-oficial-e-tipo-nome'))
})

test('relatório e transições preservam entradas e não persistem preço de fornecedor',()=>{
 const state=fixture(),before=JSON.stringify(state),report=reconcile(state,state.items.slice(0,3),state.items.slice(0,3),{allowArchive:true})
 const result=applyReconciliation({...state,reconciliation:report,now,archive:true})
 assert.equal(JSON.stringify(state),before)
 assert.ok(!/supplierPriceCents|precoBase|precoFornecedor/.test(JSON.stringify(report)))
 assert.ok(!/supplierPriceCents|precoBase|precoFornecedor/.test(JSON.stringify(result.history)))
})
