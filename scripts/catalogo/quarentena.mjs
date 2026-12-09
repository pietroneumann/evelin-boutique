import assert from 'node:assert/strict'
import {digest,normalize,productId} from './model.mjs'
const list=value=>Array.isArray(value)?value:[]
const unique=values=>[...new Set(values.filter(Boolean))].sort()
const hash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/iu.test(value)
const code=value=>typeof value==='string'?value.trim().toUpperCase():null
const name=value=>normalize(value).replace(/[^a-z0-9]/gu,'')
export const criticalReason=reason=>/NAME|TYPE|IMAGE|REFERENCE|STRUCTURE|SOURCE/iu.test(reason)
export const quarantined=(quarantine,item)=>quarantine?.sourceKeys?.includes(item.sourceKey)===true
const technical=value=>normalize(value).replace(/[^a-z0-9]+/gu,' ').trim()
const grade=value=>Array.isArray(value)&&value.length?JSON.stringify(value.map(normalize).sort()):null
function effectiveCandidate(item,identity){
 const description=technical(item.descricao),sizes=grade(item.tamanhos)
 // Nome só localiza um candidato. A ligação ao bloqueio exige também uma
 // descrição técnica confirmada e a mesma grade, ou dependência por hash/código.
 return item.categoria===identity.category&&identity.names.includes(name(item.nome))&&description.length>=12&&
     identity.descriptions.includes(description)&&sizes!==null&&identity.sizes.includes(sizes)
}
const intersects=(a,b)=>[...a].some(value=>b.has(value))
function itemTokens(item){
 const tokens=['occurrence:'+item.sourceKey]
 for(const id of [item.identityKey,item.productId])if(id)tokens.push('identity:'+id)
 for(const alias of [item.slug,...list(item.aliases)])if(alias)tokens.push('alias:'+alias)
 if(item.sourceIdentity)tokens.push('occurrence:'+item.sourceIdentity.replace(/^ocorrencia:/u,''))
 if(code(item.codigoFornecedor))tokens.push('code:'+code(item.codigoFornecedor))
 for(const image of [{sha256:item.imageSha256,decodedPixelSha256:item.imageVisual?.decodedPixelSha256},...list(item.associationImages)]){
  if(hash(image.sha256))tokens.push('hash:'+image.sha256)
  if(hash(image.decodedPixelSha256))tokens.push('pixels:'+image.decodedPixelSha256)
 }
 if(item.imageAssociation)tokens.push('scope:'+item.imageAssociation.scopeKey)
 return new Set(tokens)
}
function identityNodes(products,history){
 const byId=new Map(products.map(p=>[productId(p,products),p]))
 const identities=[...list(history.sourceIdentities?.identities),...list(history.sourceIdentities?.archivedIdentities),...list(history.sourceIdentities?.consolidatedIdentities)]
 return history.products.map(record=>{
  const p=byId.get(record.id)||record.snapshot||{},identity=identities.find(i=>i.id===record.id),e=record.evidence||{}
  const tokens=new Set(['identity:'+record.id]),category=p.categoria||identity?.category
  for(const value of [p.codigoFornecedor,e.codigoFornecedor,...list(p.variacoes).map(v=>v.codigoFornecedor),...list(identity?.references)])if(code(value))tokens.add('code:'+code(value))
  for(const row of [{sha256:e.imageSha256},...list(e.sourceImageFingerprints),...list(identity?.sourceImages),...list(identity?.publicImageFeatures)]){
   if(hash(row.sha256))tokens.add('hash:'+row.sha256)
   if(hash(row.visual?.decodedPixelSha256))tokens.add('pixels:'+row.visual.decodedPixelSha256)
  }
  for(const value of list(identity?.publicImageHashes))if(hash(value))tokens.add('hash:'+value)
  for(const row of [...list(e.occurrences),...list(identity?.occurrenceBindings)]){
   if(row.sourceKey)tokens.add('occurrence:'+row.sourceKey)
   if(hash(row.imageSha256))tokens.add('hash:'+row.imageSha256)
  }
  for(const value of [...list(e.sourceKeys),...list(p.variacoes).map(v=>v.sourceIdentity?.replace(/^ocorrencia:/u,''))])if(value)tokens.add('occurrence:'+value)
  for(const value of [record.consolidatedInto,...list(record.aliases),record.publicSlug,p.slug])if(value)tokens.add((value===record.consolidatedInto?'identity:':'alias:')+value)
  return {id:record.id,name:p.nome||record.nome,category,tokens,
   names:unique([p.nome,record.nome,identity?.publicName,...list(identity?.normalizedNames)].filter(Boolean).map(name)),
   descriptions:unique([p.descricao,...list(p.variacoes).map(v=>v.descricao),...list(identity?.descriptions).map(d=>d.text)].filter(Boolean).map(technical)),
   sizes:unique([p.tamanhos,...list(p.variacoes).map(v=>v.tamanhos),...list(identity?.sizes)].map(grade))}
 })
}

/** Quarantine is a dependency closure, never an image-to-caption assignment. */
export function buildQuarantine({products,history,first,second}){
 const none={status:'ok',active:false,criticalAmbiguities:0,quarantinedGroups:0,groups:[],sourceKeys:[],productIds:[],tokens:[],fatalReasons:[],destructiveOperationsAllowed:true}
 const critical=first.items.filter(item=>list(item.reviewReasons).some(criticalReason))
 const otherCritical=second.items.filter(item=>list(item.reviewReasons).some(criticalReason))
 if(!critical.length&&!otherCritical.length)return none
 const fatal=[],scopes=new Map(),ids=identityNodes(products,history)
 const addFatal=reason=>{if(!fatal.includes(reason))fatal.push(reason)}
 if(list(first.errors).length||list(second.errors).length)addFatal('estrutura-da-fonte-nao-confiavel')
 for(const item of [...critical,...otherCritical]){
  const scope=item.imageAssociation
  if(list(item.reviewReasons).filter(criticalReason).some(r=>r!=='FIELD_AMBIGUOUS_IMAGE_ASSOCIATION')||!scope?.bounded){addFatal('ambiguidade-sem-escopo-estrutural-delimitado');continue}
  if(!scope.sourceBlocks.length||scope.sourceBlocks.length>4||scope.imageUrls.length<1||scope.imageUrls.length>4){addFatal('escopo-estrutural-amplo-ou-incompleto');continue}
  if(!scope.scopeKey||!list(item.associationImages).length||item.associationImages.length!==scope.imageUrls.length||!item.associationImages.every(image=>hash(image.sha256))){addFatal('fotos-candidatas-sem-fingerprints-completos');continue}
  scopes.set(scope.scopeKey,scope)
 }
 const groups=[]
 for(const scope of scopes.values()){
  const members=parsed=>parsed.items.filter(item=>scope.sourceBlocks.some(block=>item.sourceKey.startsWith(block+':produto:')))
  const a=members(first),b=members(second)
  const signature=items=>JSON.stringify(items.map(item=>[item.sourceKey,item.nome,item.categoria,item.codigoFornecedor,item.tamanhos,item.cores,item.descricao,item.supplierPriceCents,unique(list(item.associationImages).map(i=>i.sha256))]))
  if(a.length<1||a.length>4||signature(a)!==signature(b)||a.some(item=>item.imageAssociation?.scopeKey!==scope.scopeKey)){addFatal('escopo-da-quarentena-divergente-ou-incompleto');continue}
  let tokens=new Set(a.flatMap(item=>[...itemTokens(item)])),changed=true
  const sourceKeys=new Set(a.map(item=>item.sourceKey)),productIds=new Set()
  while(changed){
   changed=false
   const selected=first.items.filter(item=>sourceKeys.has(item.sourceKey))
   for(const item of first.items){
    const row=itemTokens(item)
    const candidate=ids.some(id=>productIds.has(id.id)&&effectiveCandidate(item,id))
    if(intersects(tokens,row)||candidate){
     if(!sourceKeys.has(item.sourceKey)){sourceKeys.add(item.sourceKey);changed=true}
     for(const token of row)if(!tokens.has(token)){tokens.add(token);changed=true}
    }
   }
   for(const identity of ids){
    const candidate=selected.some(item=>effectiveCandidate(item,identity))
    if(intersects(tokens,identity.tokens)||candidate){
     if(!productIds.has(identity.id)){productIds.add(identity.id);changed=true}
     for(const token of identity.tokens)if(!tokens.has(token)){tokens.add(token);changed=true}
    }
   }
   if(productIds.size>8||sourceKeys.size>Math.max(12,Math.floor(first.items.length/5))){addFatal('quarentena-contamina-muitas-identidades');break}
  }
  groups.push({id:'quarentena:'+digest(scope.scopeKey).slice(0,20),classification:'AMBIGUIDADE_QUARENTENADA',scopeKeys:[scope.scopeKey],ambiguousSourceKeys:a.map(item=>item.sourceKey),sourceKeys:[...sourceKeys].sort(),productIds:[...productIds].sort(),tokens:[...tokens].sort(),
   imageHashes:unique([...tokens].filter(t=>t.startsWith('hash:')).map(t=>t.slice(5))),candidateImageHashes:unique(a.flatMap(item=>list(item.associationImages).map(image=>image.sha256))),codes:unique([...tokens].filter(t=>t.startsWith('code:')).map(t=>t.slice(5)))})
 }
 // Components that share any dependency must be quarantined together.
 for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++)if(intersects(new Set(groups[i].tokens),new Set(groups[j].tokens))){
  const a=groups[i],b=groups[j];for(const key of ['scopeKeys','ambiguousSourceKeys','sourceKeys','productIds','tokens','imageHashes','candidateImageHashes','codes'])a[key]=unique([...a[key],...b[key]])
  a.id='quarentena:'+digest(a.scopeKeys.join('|')).slice(0,20);groups.splice(j--,1)
 }
 const tokens=unique(groups.flatMap(g=>g.tokens)),sourceKeys=unique(groups.flatMap(g=>g.sourceKeys)),productIds=unique(groups.flatMap(g=>g.productIds))
 if(groups.some(group=>group.productIds.length>8)||productIds.length>Math.max(8,Math.floor(products.length/4)))addFatal('quarentena-contamina-muitas-identidades')
 if(critical.some(item=>!sourceKeys.includes(item.sourceKey))||otherCritical.some(item=>!sourceKeys.includes(item.sourceKey)))addFatal('ocorrencia-critica-fora-da-quarentena')
 // Isolation may not borrow a quarantined anchor as evidence for a new launch.
 for(const entry of history.source.frontier?.entries||[])if(productIds.includes(entry.productId))addFatal('quarentena-intersecta-ancora-principal')
 const firstMap=new Map(first.items.map(i=>[i.sourceKey,i])),secondMap=new Map(second.items.map(i=>[i.sourceKey,i]))
 for(const key of sourceKeys){const a=firstMap.get(key),b=secondMap.get(key);if(!a||!b||JSON.stringify([...itemTokens(a)].sort())!==JSON.stringify([...itemTokens(b)].sort()))addFatal('dependencias-da-quarentena-instaveis')}
 return {status:fatal.length?'blocked':'ok_with_quarantine',active:true,criticalAmbiguities:scopes.size,quarantinedGroups:groups.length,groups,sourceKeys,productIds,tokens,fatalReasons:fatal,destructiveOperationsAllowed:false}
}
export function assertIndependent(quarantine,item){
 if(!quarantine?.active)return
 assert.equal(quarantine.fatalReasons.length,0,'Quarentena não isolável.')
 assert(!quarantined(quarantine,item)&&!intersects(new Set(quarantine.tokens),itemTokens(item)),'Operação intersecta a quarentena; identidade não pode ser modificada.')
}
export function assertQuarantinePreserved({quarantine,beforeProducts,afterProducts,beforeHistory,afterHistory}){
 if(!quarantine?.active)return
 const ids=new Set(quarantine.productIds)
 for(const id of ids){
  assert.deepEqual(afterProducts.find(p=>productId(p,afterProducts)===id),beforeProducts.find(p=>productId(p,beforeProducts)===id),'Produto em quarentena foi modificado.')
  assert.deepEqual(afterHistory.products.find(r=>r.id===id),beforeHistory.products.find(r=>r.id===id),'Vínculo/histórico em quarentena foi modificado.')
  for(const key of ['identities','archivedIdentities','consolidatedIdentities'])assert.deepEqual(afterHistory.sourceIdentities?.[key]?.find(i=>i.id===id),beforeHistory.sourceIdentities?.[key]?.find(i=>i.id===id),'Identidade em quarentena foi modificada.')
 }
}
