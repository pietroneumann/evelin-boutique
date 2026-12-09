import assert from 'node:assert/strict'
import {normalize,productId,digest} from './model.mjs'
import {updateConfirmedSizes} from './reconciliar-confirmados.mjs'
import {assertIndependent} from './quarentena.mjs'

const frozen=new Set(['body-tamires','conjunto-telma','blusa-jessica','saia-jessica','camisa-marly','blusa-luiza','saia-karol-plus','vestido-thereza','blusa-cristiane','blusa-fiorella','blusa-sofia','saia-bela','blusa-paula','saia-betania'])
const compact=s=>normalize(s).replace(/[^a-z0-9]/gu,'')
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
export function planSizeUpdates({products,history,first,second,quarantine}){
 let next=products;const changes=[],pending=[]
 for(const p of products){
  if(frozen.has(p.slug)||quarantine?.productIds?.includes(productId(p,products)))continue
  const record=history.products.find(r=>r.id===productId(p,products))
  for(const binding of record?.evidence?.occurrences||[]){
   if(!['primary','color'].includes(binding.role))continue
   const a=first.items.find(o=>o.sourceKey===binding.sourceKey&&o.imageSha256===binding.imageSha256),b=second.items.find(o=>o.sourceKey===binding.sourceKey&&o.imageSha256===binding.imageSha256)
   if(!a||!b||!equal(a.tamanhos,b.tamanhos)||!Array.isArray(a.tamanhos)||!a.tamanhos.length||a.reviewReasons?.length||b.reviewReasons?.length)continue
   if(a.categoria!==p.categoria||compact(a.nome)!==compact(p.nome)&&!history.sourceIdentities?.identities.find(i=>i.id===record.id)?.normalizedNames?.includes(compact(a.nome)))continue
   const option=p.variacoes?.find(v=>v.sourceIdentity==='ocorrencia:'+a.sourceKey),target=option||(!p.variacoes&&binding.role==='primary'?p:null)
   if(!target||equal(target.tamanhos,a.tamanhos))continue
   try{assertIndependent(quarantine,a);const r=updateConfirmedSizes(next,history,a);if(r.applied){next=r.products;changes.push({productId:record.id,optionId:r.optionId,before:r.before,after:r.after,occurrence:{nome:a.nome,categoria:a.categoria,codigoFornecedor:a.codigoFornecedor,sourceKey:a.sourceKey,imageSha256:a.imageSha256,tamanhos:a.tamanhos}})}}catch{pending.push({productId:record.id,sourceKey:a.sourceKey,reason:'vínculo/grade requer revisão'})}
  }
 }
 return {products:next,changes,pending}
}
export function assertSizeEvidence({proof,products,history}){
 assert(proof?.readings?.length===2&&proof.readings[0].id!==proof.readings[1].id)
 assert(proof.readings.every(r=>r.complete&&r.imagesComplete&&r.httpChromeConsistent&&Number.isFinite(Date.parse(r.completedAt))))
 assert.equal(proof.readings[0].materialSignature,proof.readings[1].materialSignature)
 assert.equal(proof.readings[0].imageSignature,proof.readings[1].imageSignature)
 assert(proof.changes?.length)
 const items=proof.changes.map(c=>c.occurrence),result=planSizeUpdates({products,history,first:{items},second:{items},quarantine:proof.quarantine})
 assert.deepEqual(result.changes,proof.changes,'Prova de grade não reproduz os vínculos históricos.')
 assert.equal(digest(JSON.stringify(result.products)),proof.productsDigest)
 return result.products
}
