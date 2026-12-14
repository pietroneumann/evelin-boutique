import {readBrowserSource} from '../scripts/site-publico.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {readProducts,validateProducts} from '../scripts/catalogo/model.mjs'
import {updateConfirmedSizes,withdrawUnpublishedCandidate} from '../scripts/catalogo/reconciliar-confirmados.mjs'
const hash='a'.repeat(64), item={identityKey:'pending:1',slug:'pendente',nome:'Conjunto Pendente',categoria:'Conjuntos',novidade:false,entregaRapida:false,tamanhos:['P'],imagem:'p.jpg'}
const source='let produtos = '+JSON.stringify([item])+'; let produtosArquivados = []; let produtosConsolidados = []; // runtime preservado'
const record={id:item.identityKey,evidence:{occurrences:[{sourceKey:'key',imageSha256:hash,role:'primary'}]}}
const proof={id:item.identityKey,history:{products:[record]},publishedProducts:[],snapshot:{stable:true,httpChromeAgreement:true,items:[],imageHashes:[]},explicitlyAuthorized:true}
test('retirada de inclusão não publicada não arquiva históricos, mesmo com quarentena crítica',()=>{
 const r=withdrawUnpublishedCandidate(source,proof)
 assert.equal(r.automaticArchive,false);assert.equal(r.classification,'CANDIDATO_NOVO_RETIRADO_ANTES_DA_PRIMEIRA_PUBLICACAO');assert.deepEqual(readProducts(r.source),[]);assert(r.source.endsWith('// runtime preservado'))
 assert.throws(()=>withdrawUnpublishedCandidate(source,{...proof,publishedProducts:[item]}),/já publicada/)
 assert.throws(()=>withdrawUnpublishedCandidate(source,{...proof,snapshot:{...proof.snapshot,imageHashes:[hash]}}),/ainda presente/)
 assert.throws(()=>withdrawUnpublishedCandidate(source,{...proof,snapshot:{...proof.snapshot,stable:false}}),/estável/)
 assert.throws(()=>withdrawUnpublishedCandidate(source,{...proof,explicitlyAuthorized:false}),/autorização/)
})
test('grade exige hash e dono; foto adicional não altera grade principal',()=>{
 const occurrence={sourceKey:'key',imageSha256:hash,categoria:'Conjuntos',tamanhos:['G']}
 const r=updateConfirmedSizes([item],{products:[record]},occurrence);assert.deepEqual(r.products[0].tamanhos,['G']);assert.deepEqual(item.tamanhos,['P'])
 assert.throws(()=>updateConfirmedSizes([item],{products:[record]},{...occurrence,imageSha256:'b'.repeat(64)}),/dono/)
 assert.throws(()=>updateConfirmedSizes([item],{products:[record,record]},occurrence),/dono/)
 const additional=structuredClone(record);additional.evidence.occurrences[0].role='additional'
 const unchanged=updateConfirmedSizes([item],{products:[additional]},occurrence);assert.equal(unchanged.applied,false);assert.deepEqual(unchanged.products,[item])
})
test('grade secundária nunca contamina a primeira apresentação',()=>{
 const p={...item,variacoes:[{id:'a',imagem:'p.jpg',sourceIdentity:'ocorrencia:first',tamanhos:['M']},{id:'b',imagem:'b.jpg',sourceIdentity:'ocorrencia:key',tamanhos:['P']}]}
 const r=updateConfirmedSizes([p],{products:[record]},{sourceKey:'key',imageSha256:hash,categoria:'Conjuntos',tamanhos:['G']})
 assert.deepEqual(r.products[0].tamanhos,['P']);assert.deepEqual(r.products[0].variacoes[0].tamanhos,['M']);assert.deepEqual(r.products[0].variacoes[1].tamanhos,['G'])
})
test('catálogo final sem candidato Malu, históricos e Entrega rápida preservados',async()=>{
 const products=readProducts(await readBrowserSource(process.cwd())),history=JSON.parse(await fs.readFile('data/catalog-history.json','utf8'))
 assert.equal(products.some(p=>p.slug==='conjunto-malu'),false)
 assert.equal(history.products.some(p=>p.id==='modelo:852a0c9200bff02dba282b15'),false)
 assert.equal(products.filter(p=>p.nome==='Body Tamires').length,1)
 assert.equal(validateProducts(products,history).entregaRapida,15)
})
