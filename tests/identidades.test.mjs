import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {digest} from '../scripts/catalogo/model.mjs'
import {buildSourceIdentities,collectHistoricalIdentityEvidence,validateSourceIdentities,normalizeIdentityName,normalizeDescription} from '../scripts/catalogo/identidades.mjs'

const at='2026-11-30T18:00:00Z'
const makeProduct=(nome='Vestido Ana',index=0,extra={})=>({identityKey:'id-'+index,slug:'produto-'+index,nome,categoria:nome.startsWith('Saia')?'Saias':nome.startsWith('Camisa')?'Camisas':'Vestidos',codigoFornecedor:null,preco:null,precoRegular:190,tamanhos:['P','M'],cores:null,novidade:false,imagem:'assets/imagens/produtos/produto-'+index+'.jpg',...extra})
function fixture(products=[makeProduct()]){
 return {products,history:{products:products.map(product=>({id:product.identityKey,nome:product.nome,batchIds:['legado'],evidence:{codigoFornecedor:product.codigoFornecedor,imageSha256:digest(product.imagem),sourceKeys:[],imageUrls:[]}}))},confirmedAt:at,runId:'bootstrap-1'}
}
const bridge=(state,index=0,extra={})=>({id:state.products[index].identityKey,nome:state.products[index].nome,kind:'historical-original-bridge',provenance:'revisao-historica:plano-imagens#17',publicImageSha256:digest(state.products[index].imagem),sourceImages:[{sha256:digest('original-'+index),role:'source',provenance:'revisao-historica:original#17'}],...extra})

test('referência oficial previamente confirmada é forte e mantém zeros à esquerda',()=>{
 const state=fixture([makeProduct('Vestido Ana',0,{codigoFornecedor:'00123'})]),map=buildSourceIdentities(state)
 assert.equal(map.identities[0].sourceIdentityStatus,'strong')
 assert.deepEqual(map.identities[0].references,['00123'])
 assert.equal(map.identities[0].requiredMissingRuns,2)
})

test('produto sem código e só hash público permanece legacy-unresolved',()=>{
 const map=buildSourceIdentities(fixture()),identity=map.identities[0]
 assert.equal(identity.sourceIdentityStatus,'legacy-unresolved')
 assert.equal(identity.establishedAt,null)
 assert.equal(identity.allowAutomaticArchive,false)
 assert.equal(identity.sourceImages.length,0)
 assert.equal(identity.publicImageHashes.length,1)
})

test('ponte histórica documentada fornece hash de origem sem promover por nome',()=>{
 const state=fixture(),map=buildSourceIdentities({...state,localEvidence:[bridge(state)]})
 assert.equal(map.identities[0].sourceIdentityStatus,'legacy-resolved')
 assert.equal(map.identities[0].sourceImages[0].sha256,digest('original-0'))
 assert.equal(map.identities[0].firstKnownBatch,'legado')
 assert.equal(map.identities[0].establishedRun,'bootstrap-1')
})

test('alias documental conserva nome público e não herda o nome de outra peça na foto',()=>{
 const state=fixture([makeProduct('Saia Rosane Plus Size')]),before=structuredClone(state.products)
 const map=buildSourceIdentities({...state,localEvidence:[bridge(state,0,{aliases:['Saia Rosane Plus','Blusa Helena']})]})
 assert.ok(map.identities[0].normalizedNames.includes(normalizeIdentityName('Saia Rosane Plus')))
 assert.ok(!map.identities[0].normalizedNames.includes(normalizeIdentityName('Blusa Helena')))
 assert.equal(map.identities[0].publicName,'Saia Rosane Plus Size')
 assert.deepEqual(state.products,before)
})

test('legado insuficiente pode ser resolvido por nova prova documentada, sem trocar ID',()=>{
 const state=fixture(),previous=buildSourceIdentities(state)
 const next=buildSourceIdentities({...state,previous,runId:'bootstrap-2',localEvidence:[bridge(state)]})
 assert.equal(previous.identities[0].sourceIdentityStatus,'legacy-unresolved')
 assert.equal(next.identities[0].sourceIdentityStatus,'legacy-resolved')
 assert.equal(next.identities[0].id,previous.identities[0].id)
 assert.equal(next.identities[0].establishedRun,'bootstrap-2')
})

test('mesma fotografia em Camisa e Saia produz duas identidades diferentes',()=>{
 const state=fixture([makeProduct('Camisa Maisa'),makeProduct('Saia Rafaela',1)]),shared=digest('foto-compartilhada')
 const localEvidence=[0,1].map(index=>bridge(state,index,{sourceImages:[{sha256:shared,role:'source',provenance:'manifesto:compartilhada'}]}))
 const map=buildSourceIdentities({...state,localEvidence})
 assert.equal(map.identities.length,2)
 assert.notEqual(map.identities[0].id,map.identities[1].id)
 assert.notEqual(map.identities[0].type,map.identities[1].type)
 assert.equal(map.identities[0].sourceImages[0].sha256,map.identities[1].sourceImages[0].sha256)
})

test('homônimos não herdam provas um do outro',()=>{
 const state=fixture([makeProduct('Vestido Fernanda'),makeProduct('Vestido Fernanda',1)])
 const map=buildSourceIdentities({...state,localEvidence:[bridge(state,1)]})
 assert.equal(map.identities[0].sourceIdentityStatus,'legacy-unresolved')
 assert.equal(map.identities[1].sourceIdentityStatus,'legacy-resolved')
 assert.equal(map.identities[0].sourceImages.length,0)
})

test('fingerprint de origem explicitamente histórico estabelece identidade forte',()=>{
 const state=fixture(),hash=digest('imagem-fonte-autorizada')
 state.history.products[0].evidence.sourceImageFingerprints=[{sha256:hash,sourceKeys:['bloco-1']}]
 const identity=buildSourceIdentities(state).identities[0]
 assert.equal(identity.sourceIdentityStatus,'strong')
 assert.equal(identity.sourceImages[0].sha256,hash)
})

test('decisão explícita de variante impede incorporar a imagem de outra variante',()=>{
 const state=fixture(),own=digest('pamela-a'),other=digest('pamela-b')
 state.history.products[0].evidence.sourceImageFingerprints=[{sha256:own},{sha256:other}]
 state.history.products[0].evidence.occurrences=[{sourceKey:'foto-a',imageSha256:own,role:'primary'},{sourceKey:'foto-b',imageSha256:other,role:'other-variant'}]
 const identity=buildSourceIdentities(state).identities[0]
 assert.deepEqual(identity.sourceImages.map(image=>image.sha256),[own])
 assert.equal(identity.occurrenceBindings.length,1)
})

test('troca de imagem preserva ID e fingerprints previamente confirmados',()=>{
 const state=fixture(),first=buildSourceIdentities({...state,localEvidence:[bridge(state)]})
 const oldHash=first.identities[0].sourceImages[0].sha256,newHash=digest('foto-atualizada-confirmada')
 state.history.products[0].evidence.sourceImageFingerprints=[{sha256:newHash}]
 state.history.products[0].evidence.imageSha256=digest('final-novo')
 state.products[0].imagem='assets/imagens/produtos/foto-nova.jpg'
 const next=buildSourceIdentities({...state,previous:first,runId:'confirmacao-2'})
 assert.equal(next.identities[0].id,first.identities[0].id)
 assert.ok(next.identities[0].sourceImages.some(image=>image.sha256===oldHash))
 assert.ok(next.identities[0].sourceImages.some(image=>image.sha256===newHash))
 assert.equal(next.identities[0].establishedRun,'bootstrap-1')
})

test('nomes normalizados não alteram o nome público nem tamanhos conhecidos',()=>{
 const product=makeProduct('Vestido Jéssica',0,{tamanhos:['PP','P','42'],descricao:'Com zíper; tecido viscose.'})
 const identity=buildSourceIdentities(fixture([product])).identities[0]
 assert.equal(identity.publicName,'Vestido Jéssica')
 assert.deepEqual(identity.normalizedNames,['vestidojessica'])
 assert.deepEqual(identity.sizes,[['PP','P','42']])
 assert.equal(identity.descriptions[0].fingerprint,digest(normalizeDescription(product.descricao)))
 assert.equal(normalizeIdentityName(' VESTIDO  JÉSSICA '),'vestidojessica')
})

test('bootstrap não inventa lastSeen ou missingSince por existir um produto local',()=>{
 const identity=buildSourceIdentities(fixture()).identities[0]
 assert.equal(identity.lastSeenAt,null);assert.equal(identity.lastSeenRun,null)
 assert.equal(identity.missingSince,null);assert.equal(identity.missingRuns,0)
 assert.equal(identity.lastMissingRun,null)
})

test('campos de memória temporal anterior são preservados em novo bootstrap',()=>{
 const state=fixture(),first=buildSourceIdentities(state),identity=first.identities[0]
 Object.assign(identity,{lastSeenAt:'2026-11-20T12:00:00Z',lastSeenRun:'sexta-anterior',lastSeenPeriod:'2026-W47',missingSince:'2026-11-27T12:00:00Z',missingRuns:1,lastMissingRun:'sexta-atual',lastMissingPeriod:'2026-W48',requiredMissingRuns:3,lastObservationAt:'2026-11-27T12:01:00Z',lastObservation:{state:'AMBIGUO',period:'2026-W48'}})
 const next=buildSourceIdentities({...state,previous:first}).identities[0]
 for(const key of ['lastSeenAt','lastSeenRun','lastSeenPeriod','missingSince','missingRuns','lastMissingRun','lastMissingPeriod','requiredMissingRuns','lastObservationAt','lastObservation'])assert.deepEqual(next[key],identity[key])
 next.lastObservation.state='PRESENTE'
 assert.equal(identity.lastObservation.state,'AMBIGUO')
})

test('opt-in explícito é preservado somente para identidades fortes',()=>{
 const state=fixture([makeProduct('Vestido Confirmado',0,{codigoFornecedor:'00123'}),makeProduct('Vestido Legado',1)])
 const previous=buildSourceIdentities(state)
 previous.identities[0].allowAutomaticArchive=true
 previous.identities[1].allowAutomaticArchive=true
 const next=buildSourceIdentities({...state,previous})
 assert.equal(next.identities[0].allowAutomaticArchive,true)
 assert.equal(next.identities[1].allowAutomaticArchive,false)
})

test('arquivamento preserva a identidade anterior fora das contagens públicas',()=>{
 const state=fixture([makeProduct('Vestido Público'),makeProduct('Vestido Retirado',1,{codigoFornecedor:'00123'})])
 const previous=buildSourceIdentities(state),archived=structuredClone(previous.identities[1])
 Object.assign(archived,{lastSeenPeriod:'2026-W47',lastMissingPeriod:'2026-W48',lastObservation:{state:'AUSENTE CONFIRMADO'}})
 previous.identities[1]=archived
 state.history.products[1].archivedAt='2026-11-29T12:00:00Z'
 const next=buildSourceIdentities({...state,products:state.products.slice(0,1),previous})
 assert.equal(next.identities.length,1)
 assert.equal(next.counts.legacyUnresolved,1)
 assert.equal(next.counts.strong,0)
 assert.deepEqual(next.archivedIdentities,[archived])
 assert.equal(previous.identities.length,2)
})

test('restauração recupera metadados e memória da identidade arquivada pelo mesmo ID',()=>{
 const state=fixture([makeProduct('Vestido Público'),makeProduct('Vestido Restaurável',1,{codigoFornecedor:'00123'})])
 const initial=buildSourceIdentities(state),identity=initial.identities[1]
 Object.assign(identity,{lastSeenAt:'2026-11-20T12:00:00Z',lastSeenRun:'semana-1',lastSeenPeriod:'2026-W47',missingSince:'2026-11-27T12:00:00Z',missingRuns:2,lastMissingPeriod:'2026-W48'})
 const previous={...initial,identities:initial.identities.slice(0,1),archivedIdentities:[identity]}
 const next=buildSourceIdentities({...state,previous})
 assert.equal(next.identities.length,2)
 assert.deepEqual(next.archivedIdentities,[])
 const restored=next.identities.find(item=>item.id===identity.id)
 assert.equal(restored.lastSeenPeriod,'2026-W47')
 assert.equal(restored.missingRuns,2)
 assert.equal(restored.establishedRun,identity.establishedRun)
 assert.deepEqual(restored.sourceImages,identity.sourceImages)
})

test('mapa histórico não permite perder identidade sem registro de arquivamento',()=>{
 const state=fixture([makeProduct(),makeProduct('Vestido Segundo',1)]),previous=buildSourceIdentities(state)
 assert.throws(()=>buildSourceIdentities({...state,products:state.products.slice(0,1),previous}),/sem arquivamento/)
})

test('validação rejeita identidade arquivada duplicada ou também pública',()=>{
 const state=fixture(),map=buildSourceIdentities(state),identity=structuredClone(map.identities[0])
 map.archivedIdentities=[identity]
 assert.throws(()=>validateSourceIdentities(map,state.products),/também está arquivada/)
 map.archivedIdentities=[{...identity,id:'arquivado'},{...identity,id:'arquivado'}]
 assert.throws(()=>validateSourceIdentities(map,state.products),/arquivada duplicada/)
})

test('produto automático futuro só pode nascer forte e pode exigir uma execução ausente',()=>{
 const state=fixture([makeProduct('Vestido Novo',0,{codigoFornecedor:'00091'})])
 const map=buildSourceIdentities({...state,newProductIds:['id-0']})
 assert.equal(map.identities[0].sourceIdentityStatus,'strong')
 assert.equal(map.identities[0].requiredMissingRuns,1)
 assert.throws(()=>buildSourceIdentities({...fixture(),newProductIds:['id-0']}),/identidade forte/)
})

test('código repetido não se torna identidade oficial forte por conveniência',()=>{
 const state=fixture([makeProduct('Vestido Ana',0,{codigoFornecedor:'001'}),makeProduct('Vestido Ana',1,{codigoFornecedor:'001'})])
 const map=buildSourceIdentities(state)
 assert.equal(map.counts.legacyUnresolved,2)
 assert.ok(map.identities.every(identity=>identity.references.length===0))
})

test('prova destinada a outro ID não é aplicada por semelhança do nome',()=>{
 const state=fixture(),map=buildSourceIdentities({...state,localEvidence:[{...bridge(state),id:'outro-id'}]})
 assert.equal(map.counts.legacyUnresolved,1)
})

test('mapa não guarda custo, URL assinada ou dados arbitrários dos manifestos',()=>{
 const state=fixture(),local={...bridge(state),description:'Com zíper. R$ 89,90',supplierPriceCents:8990,imageUrl:'https://sites.google.com/assinada?token=segredo'}
 const map=buildSourceIdentities({...state,localEvidence:[local]})
 const json=JSON.stringify(map)
 assert.ok(!/8990|89,90|https:|supplierPrice|token|segredo/u.test(json))
 assert.equal(map.identities[0].descriptions.length,0)
 assert.throws(()=>buildSourceIdentities({...state,localEvidence:[{...bridge(state),provenance:'https://example.com/?token=segredo'}]}),/Proveniência/)
})

test('construção não modifica produtos, histórico ou metadados herdados',()=>{
 const state=fixture(),before=JSON.stringify(state)
 const map=buildSourceIdentities({...state,localEvidence:[bridge(state)]}),beforeMap=JSON.stringify(map)
 buildSourceIdentities({...state,previous:map})
 assert.equal(JSON.stringify(state),before)
 assert.equal(JSON.stringify(map),beforeMap)
})

test('validação rejeita ID duplicado e URLs internas injetadas no mapa anterior',()=>{
 const state=fixture(),map=buildSourceIdentities(state)
 map.identities[0].evidence.push({kind:'injetado',provenance:'C:/Users/exemplo/arquivo'})
 assert.throws(()=>validateSourceIdentities(map,state.products),/Mapa contém/)
})

test('ponte Git exige nome, categoria, SHA final preservado e original documentado',async()=>{
 const parent=path.resolve('verificacao/testes-identidades');await fs.mkdir(parent,{recursive:true})
 const root=await fs.mkdtemp(path.join(parent,'ponte-')),state=fixture([makeProduct('Camisa Maisa')])
 const product=state.products[0],final=Buffer.from('recorte final aprovado'),original=Buffer.from('fotografia original da camisa e saia')
 await fs.mkdir(path.dirname(path.join(root,product.imagem)),{recursive:true});await fs.writeFile(path.join(root,product.imagem),final)
 state.history.products[0].evidence.imageSha256=digest(final)
 const row={nome:product.nome,categoria:product.categoria,imagem:product.imagem,original:'assets/imagens/produtos/original.jpg',recorte:[0,0,1,0.5],indice:11,tamanhos:['P','M'],textos:['Camisa Maisa','R$ 89,90','Com botões. Tecido crepe.'],precoFornecedor:'89,90'}
 const readGit=(revision,file)=>{
  if(file==='verificacao/expansao-completa/plano-imagens.json')return Buffer.from(JSON.stringify([row]))
  if(file===product.imagem)return final
  if(file===row.original)return original
  throw new Error('Não disponível no histórico')
 }
 const result=await collectHistoricalIdentityEvidence({root,products:state.products,history:state.history,readGit,includeVisual:false})
 assert.equal(result.stats.sourceImageBridges,1)
 assert.equal(result.evidence[0].sourceImages[0].sha256,digest(original))
 assert.equal(result.evidence[0].description,'Com botões. Tecido crepe.')
 assert.ok(!/89,90|precoFornecedor/u.test(JSON.stringify(result)))
 await fs.writeFile(path.join(root,product.imagem),Buffer.from('outro asset local'))
 const conflict=await collectHistoricalIdentityEvidence({root,products:state.products,history:state.history,readGit,includeVisual:false})
 assert.equal(conflict.evidence.length,0)
 assert.equal(conflict.conflicts.length,1)
})
