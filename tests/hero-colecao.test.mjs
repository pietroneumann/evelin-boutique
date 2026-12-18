import {readBrowserSource} from '../scripts/site-publico.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import {webcrypto} from 'node:crypto'
import {parse} from 'acorn'
import {readSite,noveltyIds,digest} from '../scripts/catalogo/model.mjs'
import {canaisHero,selecionarDestaquesHero,paletasHero,textoSobreFundoHero} from '../src/shared/hero.ts'
const source=await readBrowserSource(process.cwd()),site=readSite(source),history=JSON.parse(await fs.readFile('data/catalog-history.json','utf8'))
const functions=parse(source,{ecmaVersion:'latest'}).body.filter(n=>['corSuaveHero','paletaDaFotoHero','canaisHero','textoSobreFundoHero'].includes(n.id?.name)||n.declarations?.[0].id.name==='paletaNeutraHero').map(n=>source.slice(n.start,n.end)).join('\n')
test('hero, badges e seção de novidades usam somente o lançamento confirmado mais recente',()=>{
 const ids=noveltyIds(history)
 const slides=selecionarDestaquesHero(site.products)
 assert.deepEqual(ids,new Set(history.batches.filter(b=>!b.legacy).at(-1).productIds));assert.deepEqual(new Set(site.products.filter(p=>p.novidade).map(p=>p.identityKey)),ids)
 assert(slides.length<=5);if(site.products.filter(p=>p.novidade&&p.imagem&&!p.imagemCompartilhada).length>=3)assert(slides.length>=3);assert(slides.every(p=>ids.has(p.identityKey)&&!p.imagemCompartilhada))
 assert.equal(new Set(slides.map(p=>p.identityKey)).size,slides.length)
 assert.equal(selecionarDestaquesHero(site.products.map(p=>({...p,novidade:false}))).length,0)
 const next={...history,batches:[...history.batches,{id:'proxima',legacy:false,productIds:['somente-a-proxima']}]}
 assert.deepEqual(noveltyIds(next),new Set(['somente-a-proxima']))
})
function contextoDaPaleta(render){
 const contexto=vm.createContext({URL,crypto:webcrypto,document:{createElement:()=>({getContext:()=>({drawImage(){},getImageData(){return {data:new Uint8ClampedArray(Array.from({length:1920},(_,i)=>[...render(i%40,Math.floor(i/40)),255]).flat())}}})})}})
 vm.runInContext(functions,contexto)
 contexto.paletasHero=paletasHero
 contexto.canaisHero=canaisHero
 contexto.textoSobreFundoHero=textoSobreFundoHero
 return contexto
}
const foto={naturalWidth:600,naturalHeight:1000,src:'https://example.test/assets/imagens/produtos/exemplo.jpg'}
const luminancia=cor=>cor.match(/[a-f0-9]{2}/gi).map(c=>parseInt(c,16)/255)
 .map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((v,c,i)=>v+c*[.2126,.7152,.0722][i],0)
const contraste=(fundo,texto)=>{
 const cores=[luminancia(fundo),luminancia(texto)].sort((a,b)=>b-a)
 return (cores[0]+.05)/(cores[1]+.05)
}

test('paletas revisadas usam identidade e conteúdo da foto com contraste suficiente',async()=>{
 const contexto=contextoDaPaleta(()=>[222,201,164])
 const paletas=vm.runInContext('paletasHero',contexto)
 const fundos=new Set()
 for(const [id,paleta] of Object.entries(paletas)){
   const bytes=await fs.readFile('assets/imagens/produtos/'+paleta.foto)
   assert.equal(digest(bytes),paleta.sha256)
   const imagem={...foto,src:foto.src.replace('exemplo.jpg',paleta.foto)}
   contexto.fetch=async()=>({ok:true,arrayBuffer:async()=>bytes})
   assert.equal((await contexto.paletaDaFotoHero({identityKey:id},imagem)).fundo,paleta.tecido)
   contexto.fotosV3={index:{['assets/imagens/produtos/'+paleta.foto]:{hash:paleta.sha256}}}
   contexto.fetch=()=>assert.fail('O hash original foi verificado no build.')
   assert.equal((await contexto.paletaDaFotoHero({identityKey:id},imagem)).fundo,paleta.tecido)
   delete contexto.fotosV3
   assert.equal((await contexto.paletaDaFotoHero({identityKey:'outra-peca'},imagem)).fundo,'#F1E5DF')
   contexto.fetch=async()=>({ok:true,arrayBuffer:async()=>new Uint8Array([0])})
   assert.equal((await contexto.paletaDaFotoHero({identityKey:id},imagem)).fundo,'#F1E5DF')
   assert(contraste(paleta.tecido,contexto.textoSobreFundoHero(contexto.canaisHero(paleta.tecido)))>=4.5)
   fundos.add(paleta.tecido)
 }
 assert.equal(fundos.size,5)
})

test('fotos futuras distinguem a roupa central do cenário e usam neutro quando ambíguas',async()=>{
 let tecido=[24,54,42], modo='roupa'
 const contexto=contextoDaPaleta((x,y)=>{
   if(modo==='cenário')return tecido
   if(x<16||x>=24||y<16||y>=28||(modo==='uma faixa'&&y>=22))return [225,200,159]
   return tecido
 })
 const futuro={identityKey:'novo-lote',categoria:'Vestidos'}
 const verde=await contexto.paletaDaFotoHero(futuro,foto)
 assert.equal(verde.fundo,'#18362a')
 tecido=[35,66,140]
 const azul=await contexto.paletaDaFotoHero(futuro,foto)
 assert.equal(azul.fundo,'#23428c')
 tecido=[168,190,136]
 assert.equal((await contexto.paletaDaFotoHero(futuro,foto)).fundo,'#a8be88')
 for(const tipo of ['cenário','uma faixa']){
   modo=tipo
   assert.equal((await contexto.paletaDaFotoHero(futuro,foto)).fundo,'#F1E5DF')
 }
 assert.equal(contexto.corSuaveHero({...foto,naturalHeight:300},'Vestidos').fundo,'#F1E5DF')
})

test('texto e controles mantêm contraste AA em tons escuros, claros, neutros e intermediários',()=>{
 const contexto=contextoDaPaleta(()=>[0,0,0])
 const texto=cor=>contexto.textoSobreFundoHero(contexto.canaisHero(cor))
 assert.equal(texto('#18362E'),'#FFFFFF')
 assert.equal(texto('#B99365'),'#000000')
 assert.equal(texto('#F1E5DF'),'#000000')
 for(let i=0;i<256;i++){
   const rgb=i.toString(16).padStart(2,'0')
   const cor='#'+rgb.repeat(3)
   assert(contraste(cor,texto(cor))>=4.5)
 }
})

test('hero premium aplica a paleta dinâmica ao painel inteiro e respeita redução de movimento',async()=>{
 const css=await fs.readFile('src/styles/premium.css','utf8')
 assert.match(css,/\.premium-store #inicio\s*\{[\s\S]*background:var\(--hero-fundo,var\(--panel\)\)!important/)
 assert.match(css,/\.premium-store #inicio \.hero-conteudo h1\s*\{[\s\S]*color:var\(--hero-texto-cor,var\(--ink\)\)/)
 assert.match(css,/\.premium-store #inicio \.hero-texto\s*\{[\s\S]*color:var\(--hero-texto-cor,var\(--muted\)\)/)
 assert.match(css,/\.premium-store #inicio \.hero-botoes \.botao-principal\s*\{[\s\S]*background:var\(--hero-texto-cor,var\(--accent\)\)/)
 assert.doesNotMatch(css,/\.premium-store #inicio \.hero-controles\s*\{[^}]*--hero-fundo/)
 assert.match(css,/\.premium-store #inicio \.hero-midia\s*\{[^}]*background:var\(--hero-fundo\);transition:background-color \.6s ease/)
 assert.match(css,/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.premium-store #inicio,.premium-store #inicio \.hero-midia\s*\{\s*transition:none/)
})
