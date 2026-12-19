import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {planSizeUpdates,assertSizeEvidence} from '../scripts/catalogo/grades-automaticas.mjs'
import {digest} from '../scripts/catalogo/model.mjs'
import {publicationPlan} from '../scripts/catalogo/publicar.mjs'
const hash='a'.repeat(64),p={identityKey:'id',slug:'blusa-teste',nome:'Blusa Teste',categoria:'Blusas',codigoFornecedor:'001',preco:null,tamanhos:['P','M'],imagem:'assets/imagens/produtos/blusa-teste.jpg'}
const history={products:[{id:'id',evidence:{occurrences:[{sourceKey:'k',imageSha256:hash,role:'primary'}]}}]}
const o={nome:p.nome,categoria:p.categoria,codigoFornecedor:'001',sourceKey:'k',imageSha256:hash,tamanhos:['M']}
const plan=(a=o,b=o,extra={})=>planSizeUpdates({products:[p],history,first:{items:[a]},second:{items:[b]},...extra})
test('sexta sem mudança não produz grade/commit novo; grade comprovada é idempotente',()=>{
 assert.equal(plan({...o,tamanhos:p.tamanhos}).changes.length,0)
 const r=plan();assert.deepEqual(r.products[0].tamanhos,['M'])
 assert.equal(planSizeUpdates({products:r.products,history,first:{items:[o]},second:{items:[o]}}).changes.length,0)
})
test('grade exige duas leituras iguais, mesmo hash/categoria/código e fora da quarentena',()=>{
 assert.equal(plan(o,{...o,tamanhos:['G']}).changes.length,0)
 assert.equal(plan({...o,imageSha256:'b'.repeat(64)}).changes.length,0)
 assert.equal(plan({...o,categoria:'Saias'}).changes.length,0)
 assert.equal(plan({...o,codigoFornecedor:'002'}).changes.length,0)
 assert.equal(plan(o,o,{quarantine:{productIds:['id']}}).changes.length,0)
 assert.deepEqual(plan(o,o,{first:{items:[]},second:{items:[]}}).products,[p])
})
test('prova reproduz grade sem liberar preço ou outros arquivos no publicador',()=>{
 const r=plan(),reading={id:'r1',complete:true,imagesComplete:true,httpChromeConsistent:true,completedAt:'2026-12-09T20:00:00Z',materialSignature:'s',imageSignature:'i'}
 const proof={changes:r.changes,productsDigest:digest(JSON.stringify(r.products)),readings:[reading,{...reading,id:'r2'}]}
 assert.deepEqual(assertSizeEvidence({proof,products:[p],history}),r.products)
 const source=ps=>'let produtos = '+JSON.stringify(ps)+';'
 const args={beforeSource:source([p]),afterSource:source(r.products),beforeHistory:history,history:{...history,lastSizeUpdate:proof},changedPaths:['script.js','data/catalog-history.json'],trackedPaths:[]}
 assert.deepEqual(publicationPlan(args).files,['data/catalog-history.json','script.js'])
 assert.throws(()=>publicationPlan({...args,changedPaths:[...args.changedPaths,'index.html']}))
 assert.throws(()=>publicationPlan({...args,afterSource:source([{...r.products[0],preco:10}])}))
})
test('Instagram novo, três horários e timezone explícito preservam despacho manual e deploy restrito',async()=>{
 const html=await fs.readFile('index.html','utf8'),workflow=await fs.readFile('.github/workflows/atualizar-catalogo.yml','utf8')
 assert(!html.includes('contato.evelinboutique'));assert(html.includes('https://www.instagram.com/evelinboutiquedelivery/'))
 assert.match(workflow,/5 14,16,18 \* \* 5/);assert.match(workflow,/America\/Sao_Paulo/);assert.match(workflow,/workflow_dispatch/);assert.match(workflow,/concurrency:/);assert.match(workflow,/\.\/\.github\/workflows\/publicar-site.yml/)
})
