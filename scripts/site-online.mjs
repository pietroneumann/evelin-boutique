import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {publicFiles,auditPublicBytes} from './site-publico.mjs'
import {digest} from './catalogo/model.mjs'
const origin='https://evelinboutiquedelivery.com.br/'
// A propagação pode atrasar; nunca aceitar outra versão como prova do deploy.
let ready=false
for(let attempt=0;attempt<20;attempt++){
 const response=await fetch(origin+'script.js',{cache:'no-store',signal:AbortSignal.timeout(30000)})
 ready=response.ok&&digest(Buffer.from(await response.arrayBuffer()))===digest(await fs.readFile('script.js'))
 if(ready)break
 await new Promise(resolve=>setTimeout(resolve,10000))
}
assert(ready,'Domínio não confirmou o JavaScript deste commit.')
const files=await publicFiles(process.cwd())
for(let start=0;start<files.length;start+=8)await Promise.all(files.slice(start,start+8).map(async file=>{
 const response=await fetch(origin+(file==='index.html'?'':file),{cache:'no-store',signal:AbortSignal.timeout(60000)})
 assert.equal(response.status,200,file);const bytes=Buffer.from(await response.arrayBuffer())
 assert.equal(digest(bytes),digest(await fs.readFile(file)),file+' diverge do commit')
 auditPublicBytes(file,bytes)
 if(/\.(png|jpe?g|webp)$/u.test(file)){const image=await sharp(bytes).metadata();assert(image.width>0&&image.height>0)}
}))
for(const route of ['tests/','tests/fonte.test.mjs','verificacao/','data/catalog-history.json','scripts/site-publico.mjs']){
 const response=await fetch(origin+route,{cache:'no-store',signal:AbortSignal.timeout(30000)});assert.equal(response.status,404,route);await response.body?.cancel()
}
console.log(JSON.stringify({published:true,exactFiles:files.length,internal404:true,https:true}))
