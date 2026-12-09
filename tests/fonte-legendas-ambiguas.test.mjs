import test from 'node:test'
import assert from 'node:assert/strict'
import {parseCatalogo} from '../scripts/catalogo/fonte.mjs'
const url='https://sites.google.com/sitesv-images-rt/foto-compartilhada=w1280'
const caption=(id,name)=>`<div class="oKdM2c ZZyype"><div id="${id}"><div class="tyJCtd"><p>${name}</p><p>(P, M) R$ 100,00</p></div></div></div>`
const image=`<div class="oKdM2c ZZyype"><div class="tyJCtd"><img src="${url}"></div></div>`
const page=content=>`<!doctype html><html><body><section><div jscontroller="sGwD4d" jsname="F57UId">${content}</div></section></body></html>`
test('Telma/Tamires: legendas independentes na mesma coluna não comprovam vínculo com a foto',()=>{
 const result=parseCatalogo(page(image+caption('telma','Conjunto Telma')+caption('tamires','Body Tamires')))
 assert.equal(result.items.length,2)
 assert(result.items.every(p=>p.imageUrl===null&&p.reviewReasons.includes('FIELD_AMBIGUOUS_IMAGE_ASSOCIATION')))
})
test('múltiplas fotos continuam ambíguas mesmo com uma única legenda',()=>{
 const result=parseCatalogo(page(image+image.replace('foto-compartilhada','outra-foto')+caption('exemplo','Conjunto Exemplo')))
 assert.equal(result.items[0].imageUrl,null)
 assert(result.items[0].reviewReasons.includes('FIELD_AMBIGUOUS_IMAGE_ASSOCIATION'))
})
test('duas peças explicitamente descritas no mesmo módulo continuam compartilhando a imagem',()=>{
 const result=parseCatalogo(page(image+`<div id="pecas" class="tyJCtd"><p>Blusa Exemplo</p><p>(P) R$ 100,00</p><p>Saia Exemplo</p><p>(M) R$ 200,00</p></div>`))
 assert.equal(result.items.length,2)
 assert(result.items.every(p=>p.imageUrl===url&&p.sharedImage&&p.reviewReasons.length===0))
})
