import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {parse} from 'parse5'
import {auditV3} from '../scripts/build-v3.mjs'
import {digest,readSite,storefrontPath} from '../scripts/catalogo/model.mjs'
import {lerItens} from '../scripts/galeria-medidas/publico.mjs'
import {exibir} from '../src/shared/exibicao.ts'
import {photosFor,preparePhotos,photoFiles} from '../scripts/imagens-v3.mjs'

const output=path.resolve(process.argv[2]??'verificacao/v3-release')
const host='https://evelinboutiquedelivery.com.br'
const reference=process.argv[3]
assert(reference===undefined||reference==='--catalogo-atual','Referência de catálogo inválida.')
const baseline=reference==='--catalogo-atual' ? 'catalogo-atual' : 'f208f94d51961c257244d7a958154218fac92071'
const cadastro=readSite(reference==='--catalogo-atual'
    ? await fs.readFile(storefrontPath,'utf8')
    : execFileSync('git',['show',baseline+':script.js'],{encoding:'utf8'}))
const original=exibir(cadastro,await lerItens(process.cwd()))
// A capa só troca a foto mostrada: tirando o campo da imagem, tudo é idêntico ao cadastro.
const semImagem=site=>JSON.parse(JSON.stringify(site,(k,v)=>k==='imagem'?undefined:v))
assert.deepEqual(semImagem(original),semImagem(cadastro))
const snapshot=JSON.parse(await fs.readFile(path.join(output,'catalogo-publico.json'),'utf8'))
for(const key of ['products','archivedProducts','consolidatedProducts'])assert.deepEqual(snapshot[key],original[key])
const expected=new Set(original.products.map(p=>host+'/produto/'+p.slug+'/'))
const sitemap=await fs.readFile(path.join(output,'sitemap.xml'),'utf8')
const listed=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(listed.length,new Set(listed).size)
assert.deepEqual(new Set(listed.filter(url=>url.includes('/produto/'))),expected)
const categories=[...new Set(original.products.map(p=>p.categoria))]
const categoryPath=name=>'/categoria/'+name.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()+'/'
assert.deepEqual(new Set(listed),new Set([
    ...expected,...['/','/catalogo/','/novidades/','/entrega-rapida/','/privacidade/',...categories.map(categoryPath)].map(url=>host+url),
]))
const robots=await fs.readFile(path.join(output,'robots.txt'),'utf8')
assert.equal(robots,'User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n')
const manifest=await auditV3(output)
const allFiles=new Set(manifest.map(item=>item.file))
const homeIds=new Set([...nodes(parse(await fs.readFile(path.join(output,'index.html'),'utf8')))].map(n=>attr(n,'id')).filter(Boolean))

function attr(node,name){return node.attrs?.find(item=>item.name===name)?.value}
function* nodes(node){yield node;for(const child of node.childNodes||[])yield* nodes(child)}
const text=node=>[...nodes(node)].filter(n=>n.nodeName==='#text').map(n=>n.value).join('')
async function readPage(url){
    const pathname=new URL(url).pathname
    const file=path.join(output,pathname,pathname.endsWith('/')?'index.html':'')
    const all=[...nodes(parse(await fs.readFile(file,'utf8')))]
    return {all,canonical:all.find(n=>attr(n,'rel')==='canonical'),h1:all.filter(n=>n.tagName==='h1'),
        schemas:all.filter(n=>attr(n,'type')==='application/ld+json').flatMap(n=>JSON.parse(text(n)))}
}
let links=0
const titles=new Set()
const guides=new Set()
function auditLinks(page,url){
    for(const node of page.all){
        const values=['href','src','poster'].map(name=>attr(node,name)).filter(Boolean)
        values.push(...(attr(node,'srcset')??'').split(',').map(part=>part.trim().split(/\s+/)[0]).filter(Boolean))
        for(const value of values){
            const destination=new URL(value,host+'/')
            if(destination.origin!==host)continue
            const file=decodeURIComponent(destination.pathname.slice(1))
            assert(allFiles.has(file.endsWith('/')||file===''?file+'index.html':file),url+' → '+value)
            if(!file&&destination.hash)assert(homeIds.has(decodeURIComponent(destination.hash.slice(1))),url+' → '+value)
            links++
        }
    }
}
for(const url of listed){
    const page=await readPage(url)
    assert.equal(attr(page.canonical,'href'),url)
    assert.equal(page.h1.length,1,url)
    const title=text(page.all.find(n=>n.tagName==='title'))
    assert(title && !titles.has(title),url+' precisa de um title próprio')
    titles.add(title)
    assert(page.all.some(n=>attr(n,'name')==='description'&&attr(n,'content')),url)
    assert.equal(attr(page.all.find(n=>attr(n,'property')==='og:url'),'content'),url)
    assert(page.all.some(n=>attr(n,'property')==='og:image:alt'&&attr(n,'content')),url)
    if(url===host+'/'){
        const sections=page.all.map(n=>attr(n,'id'))
        assert(sections.indexOf('novidades')<sections.indexOf('entrega-selecao'))
        assert(sections.indexOf('entrega-selecao')<sections.indexOf('catalogo'))
        assert.match(attr(page.all.find(n=>attr(n,'id')==='hero-link'),'href'),/^\/produto\//u)
        const hero=page.all.find(n=>n.tagName==='img'&&attr(n,'class')?.split(/\s+/u).includes('hero-ativa'))
        assert.match(attr(hero,'src'),/^\/assets\/(?:imagens\/produtos|galeria\/capas)\//u)
        assert.match(attr(hero,'srcset'),/^\/fotos-v3\//u)
        assert.equal(attr(hero,'fetchpriority'),'high')
        assert(page.all.some(n=>n.tagName==='script'&&attr(n,'type')==='module'&&attr(n,'src')?.startsWith('/_astro/')))
    }
    if(url.includes('/categoria/')){
        const description=attr(page.all.find(n=>attr(n,'name')==='description'),'content')
        assert(!guides.has(description),url+' precisa de uma descrição de categoria própria')
        guides.add(description)
        assert(page.schemas.some(s=>s['@type']==='BreadcrumbList'))
    }
    assert(!page.all.some(n=>attr(n,'name')==='robots'&&attr(n,'content')?.includes('noindex')),url)
    auditLinks(page,url)
}
for(const product of original.products){
    const page=await readPage(host+'/produto/'+product.slug+'/')
    const presentation=product.variacoes?.[0]??product
    assert.equal(text(page.h1[0]),product.nome)
    assert(page.all.some(n=>attr(n,'data-v3-compra')===product.identityKey))
    assert(page.all.some(n=>n.tagName==='dialog'&&attr(n,'data-v3-zoom')!==undefined))
    assert(page.all.some(n=>attr(n,'src')==='/'+presentation.imagem))
    const schema=page.schemas.find(s=>s['@type']==='Product')
    assert.equal(schema?.offers.price,presentation.precoRegular?.toFixed(2),product.slug)
    assert(!schema?.offers.availability&&!schema?.review&&!schema?.aggregateRating)
    if(schema){
        assert.equal(schema.name,product.nome)
        assert.deepEqual(schema.image,[host+'/'+presentation.imagem])
        assert.equal(schema.offers.priceCurrency,'BRL')
        assert.equal(schema.offers.url,host+'/produto/'+product.slug+'/')
    }
}
for(const alias of original.consolidatedProducts){
    const target=original.products.find(p=>p.identityKey===alias.produtoId)
    const page=await readPage(host+'/produto/'+alias.slug+'/')
    assert.equal(attr(page.canonical,'href'),host+'/produto/'+target.slug+'/')
    assert(page.all.some(node=>attr(node,'href')==='/produto/'+target.slug+'/?variacao='+encodeURIComponent(alias.variacaoId)))
    assert(page.all.some(n=>attr(n,'name')==='robots'&&attr(n,'content')?.includes('noindex')))
    auditLinks(page,alias.slug)
}
for(const archived of original.archivedProducts){
    const page=await readPage(host+'/produto/'+archived.slug+'/')
    assert.equal(text(page.h1[0]),'Produto fora do catálogo')
    assert(page.all.some(n=>attr(n,'name')==='robots'&&attr(n,'content')?.includes('noindex')))
    auditLinks(page,archived.slug)
}
const missing=await readPage(host+'/404.html')
assert.equal(text(missing.h1[0]),'Página não encontrada')
assert.equal(missing.canonical,undefined)
assert(missing.all.some(n=>attr(n,'name')==='robots'&&attr(n,'content')?.includes('noindex')))
auditLinks(missing,host+'/404.html')
const quarantineTest=await fs.mkdtemp(path.resolve('verificacao/v3-test-public-'))
await fs.mkdir(path.join(quarantineTest,'_astro'))
await fs.writeFile(path.join(quarantineTest,'_astro','interno.js'),'// arquivo sem relação com o build')
await assert.rejects(()=>auditV3(quarantineTest),/Arquivo inesperado: _astro\/interno.js/)
const newPhoto='assets/imagens/produtos/foto-do-proximo-lote.jpg'
const originalPhoto=await fs.readFile(cadastro.products.find(p=>p.slug==='vestido-carmita').imagem)
const computed=[]
for(let run=0;run<2;run++){
    const fixture=await fs.mkdtemp(path.resolve('verificacao/teste-fotos-v3-'))
    const target=path.join(fixture,newPhoto)
    await fs.mkdir(path.dirname(target),{recursive:true})
    await fs.writeFile(target,originalPhoto)
    const index=await photosFor(fixture,[newPhoto])
    const release=path.join(fixture,'publico')
    await preparePhotos(fixture,release,index)
    assert.equal(index[newPhoto].hash,digest(originalPhoto))
    assert.deepEqual(await fs.readFile(target),originalPhoto)
    computed.push(await Promise.all([...photoFiles(index).keys()].map(async file=>[file,digest(await fs.readFile(path.join(release,file)))])))
}
assert.deepEqual(computed[0],computed[1])
const summary={baseline,products:snapshot.products.length,aliases:snapshot.consolidatedProducts.length,archived:snapshot.archivedProducts.length,
    categories:[...new Set(snapshot.products.map(p=>p.categoria))].length,novelties:snapshot.products.filter(p=>p.novidade).length,
    delivery:snapshot.products.filter(p=>p.entregaRapida).length,indexable:listed.length,allDataIdentical:true,
    links, images:manifest.filter(p=>p.file.startsWith('assets/')).length,
    derivatives:manifest.filter(p=>p.file.startsWith('fotos-v3/')).length,
    maxFileBytes:Math.max(...manifest.map(p=>p.bytes)),files:manifest.length,bytes:manifest.reduce((a,b)=>a+b.bytes,0)}
await fs.writeFile(path.join('verificacao',path.basename(output)+'-equivalencia.json'),JSON.stringify(summary,null,2)+'\n')
console.log(JSON.stringify(summary))
