import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import sharp from 'sharp'
import {readSite, validateProducts, storefrontPath, digest} from './catalogo/model.mjs'
import {publicFiles, auditPublicBytes, auditPublicText} from './site-publico.mjs'
import {validateImageFiles} from './catalogo/imagens.mjs'
import {photosFor, preparePhotos, photoFiles} from './imagens-v3.mjs'
import {inspectPublicHtml,securityHeaders} from './politica-v3.mjs'
import {galleryFiles,lerItens} from './galeria-medidas/publico.mjs'
import {exibir} from '../src/shared/exibicao.ts'

const root=fileURLToPath(new URL('../',import.meta.url))
const verification=path.resolve(root,'verificacao')
const slug=value=>value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
const catalog=async()=>readSite(await fs.readFile(path.join(root,storefrontPath),'utf8'))

// Foto do cadastro que a capa substituiu em todas as peças não vai para o site, a não ser que a página a cite por outro motivo.
export async function siteAssets(){
    const site=await catalog(),mostrado=JSON.stringify(exibir(site,await lerItens(root)).products.map(p=>[p.imagem,...(p.variacoes??[]).map(v=>v.imagem)]))
    const cadastro=new Set(site.products.flatMap(p=>[p.imagem,...(p.variacoes??[]).map(v=>v.imagem)]))
    const paginas=(await Promise.all(['script.js','index.html','style.css'].map(file=>fs.readFile(path.join(root,file),'utf8')))).join('\n')
    const usadas=(await publicFiles(root)).filter(f=>f.startsWith('assets/')&&!(cadastro.has(f)&&!mostrado.includes(JSON.stringify(f))&&!paginas.includes(f)))
    return [...usadas,...await galleryFiles(root)]
}

async function filesAt(directory,prefix=''){
    const files=[]
    for(const entry of await fs.readdir(directory,{withFileTypes:true})){
        const file=prefix+entry.name
        assert(!entry.isSymbolicLink(),'Link simbólico no artefato: '+file)
        if(entry.isDirectory())files.push(...await filesAt(path.join(directory,entry.name),file+'/'))
        else {assert(entry.isFile());files.push(file)}
    }
    return files.sort()
}

function allowedFiles(site,assets){
    const categories=[...new Set(site.products.map(p=>p.categoria))]
    const products=[...site.products,...site.archivedProducts,...site.consolidatedProducts]
    assert(products.every(p=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(p.slug)))
    return new Set([
        'index.html','404.html','catalogo/index.html','novidades/index.html','entrega-rapida/index.html','privacidade/index.html',
        'catalogo-publico.json','imagens-v3.json','robots.txt','sitemap.xml','script.js','style.css','_headers',
        ...categories.map(c=>'categoria/'+slug(c)+'/index.html'),
        ...products.map(p=>'produto/'+p.slug+'/index.html'),
        ...assets
    ])
}

export async function auditV3(directory,photoIndex){
    const site=exibir(await catalog(),await lerItens(root)), assets=await siteAssets()
    const photos=photoIndex??await photosFor(root,assets)
    const derivatives=photoFiles(photos)
    const allowed=allowedFiles(site,[...assets,...derivatives.keys()]), files=await filesAt(directory)
    assert(files.length<20_000,'Limite de arquivos do Workers Free excedido.')
    for(const file of files.filter(f=>allowed.has(f)&&f.endsWith('.html'))){
        const bundles=inspectPublicHtml(await fs.readFile(path.join(directory,file),'utf8'))
        for(const bundle of bundles)allowed.add(bundle)
    }
    const manifest=[]
    for(const file of files){
        assert(allowed.delete(file),'Arquivo inesperado: '+file)
        const bytes=await fs.readFile(path.join(directory,file))
        assert(bytes.length<25*1024**2,'Arquivo supera limite de hospedagem: '+file)
        auditPublicBytes(file,bytes)
        if(file==='_headers'){
            assert.equal(bytes.toString('utf8'),securityHeaders)
        }else if(file==='catalogo-publico.json'){
            const output=JSON.parse(bytes.toString('utf8'))
            assert.deepEqual(Object.keys(output).sort(),['archivedProducts','consolidatedProducts','products'])
            for(const key of Object.keys(output))assert.deepEqual(output[key],site[key])
            assert(!/precoBase|precoFornecedor|supplierPrice|supplierCost|catalog-history\.json|verificacao\//iu.test(bytes.toString('utf8')))
        }else if(file==='imagens-v3.json'){
            assert.deepEqual(JSON.parse(bytes.toString('utf8')),photos)
        }else if(derivatives.has(file)){
            const expected=derivatives.get(file), meta=await sharp(bytes).metadata()
            assert(meta.format==='webp'&&meta.width===expected.width&&Math.abs(meta.height-expected.height)<1.1
                &&!meta.exif&&!meta.iptc&&!meta.xmp,'Derivado inválido: '+file)
        }else if(file==='script.js'){
            assert.equal(digest(bytes),digest(await fs.readFile(path.join(root,file))))
            assert(!/precoBase|precoFornecedor|supplierPrice|supplierCost|catalog-history\.json|verificacao\//iu.test(bytes.toString('utf8')))
        }else if(/\.(?:html|js|css|txt|xml|svg)$/u.test(file)){
            auditPublicText(file,bytes.toString('utf8'))
        }
        if(file.startsWith('assets/'))assert.equal(digest(bytes),digest(await fs.readFile(path.join(root,file))))
        manifest.push({file,bytes:bytes.length,sha256:digest(bytes)})
    }
    assert.equal(allowed.size,0,'Arquivos ausentes: '+[...allowed].join(', '))
    return manifest
}

async function build(destination){
    const out=path.resolve(root,destination)
    assert(out.startsWith(verification+path.sep),'A saída fica dentro de verificacao/.')
    await assert.rejects(fs.access(out),{code:'ENOENT'},'Escolha um destino novo para preservar os artefatos anteriores.')
    const workspace=await fs.mkdtemp(path.join(verification,'.v3-build-'))
    const staging=path.join(workspace,'site')
    const site=await catalog(),history=JSON.parse(await fs.readFile(path.join(root,'data/catalog-history.json'),'utf8'))
    validateProducts(site.products,history)
    await validateImageFiles(root,site.products,history)
    const assets=await siteAssets()
    const photos=await photosFor(root,assets)
    const photoIndex=path.join(workspace,'imagens-v3.json')
    await fs.writeFile(photoIndex,JSON.stringify(photos))
    const astro=JSON.parse(await fs.readFile(path.join(root,'node_modules/astro/package.json'),'utf8'))
    execFileSync(process.execPath,[path.join(root,'node_modules/astro',typeof astro.bin==='string'?astro.bin:astro.bin.astro),'build'],{
        cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',EVELIN_V3_OUT:staging,EVELIN_V3_PHOTOS:photoIndex},stdio:'inherit'
    })
    for(const file of ['script.js','style.css',...assets]){
        const target=path.join(staging,file)
        await fs.mkdir(path.dirname(target),{recursive:true})
        await fs.copyFile(path.join(root,file),target,fs.constants.COPYFILE_EXCL)
    }
    await preparePhotos(root,staging,photos)
    await fs.writeFile(path.join(staging,'_headers'),securityHeaders,{flag:'wx'})
    const manifest=await auditV3(staging,photos)
    await fs.mkdir(path.dirname(out),{recursive:true})
    await fs.rename(staging,out)
    await fs.writeFile(path.join(workspace,'manifesto.json'),JSON.stringify(manifest,null,2)+'\n')
    console.log(JSON.stringify({out,manifest:path.join(workspace,'manifesto.json'),files:manifest.length,bytes:manifest.reduce((n,p)=>n+p.bytes,0)}))
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))
    await build(process.argv[2]||'verificacao/v3-release')
