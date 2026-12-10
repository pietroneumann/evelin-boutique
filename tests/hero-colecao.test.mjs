import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import {parse} from 'acorn'
import {readSite,noveltyIds} from '../scripts/catalogo/model.mjs'
const source=await fs.readFile('script.js','utf8'),site=readSite(source),history=JSON.parse(await fs.readFile('data/catalog-history.json','utf8'))
const functions=parse(source,{ecmaVersion:'latest'}).body.filter(n=>n.type==='FunctionDeclaration'&&['selecionarDestaquesHero','corSuaveHero'].includes(n.id.name)).map(n=>source.slice(n.start,n.end)).join('\n')
test('hero, badges e seção de novidades usam somente o lançamento confirmado mais recente',()=>{
 const ids=noveltyIds(history),context=vm.createContext({produtoDaVariacao:p=>p.variacoes?.[0]||p});vm.runInContext(functions,context)
 const slides=context.selecionarDestaquesHero(site.products)
 assert.deepEqual(ids,new Set(history.batches.filter(b=>!b.legacy).at(-1).productIds));assert.deepEqual(new Set(site.products.filter(p=>p.novidade).map(p=>p.identityKey)),ids)
 assert(slides.length<=5);if(site.products.filter(p=>p.novidade&&p.imagem&&!p.imagemCompartilhada).length>=3)assert(slides.length>=3);assert(slides.every(p=>ids.has(p.identityKey)&&!p.imagemCompartilhada))
 assert.equal(new Set(slides.map(p=>p.identityKey)).size,slides.length)
 assert.equal(context.selecionarDestaquesHero(site.products.map(p=>({...p,novidade:false}))).length,0)
 const next={...history,batches:[...history.batches,{id:'proxima',legacy:false,productIds:['somente-a-proxima']}]}
 assert.deepEqual(noveltyIds(next),new Set(['somente-a-proxima']))
})
test('fundos derivados de imagens permanecem claros e diferentes, sem mudar as cores do catálogo',()=>{
 let rgb=[180,20,30]
 const context=vm.createContext({document:{createElement:()=>({getContext:()=>({drawImage(){},getImageData(){return {data:new Uint8ClampedArray(Array.from({length:1024},()=>[...rgb,255]).flat())}}})})}})
 vm.runInContext(functions,context)
 const red=context.corSuaveHero({naturalWidth:100,naturalHeight:200});rgb=[20,50,180];const blue=context.corSuaveHero({naturalWidth:100,naturalHeight:200})
 assert.notEqual(red,blue)
 const channels=color=>color.match(/\d+/g).map(Number)
 assert(channels(red).some((channel,i)=>Math.abs(channel-channels(blue)[i])>=36))
 const luminance=rgb=>rgb.map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
   .reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0)
 for(const rgb of [channels(red),channels(blue),[179,179,179]]){
   assert((luminance(rgb)+.05)/(luminance([80,58,64])+.05)>=4.5)
 }
 assert.deepEqual(site.products.map(p=>p.cores),readSite(source).products.map(p=>p.cores))
})
