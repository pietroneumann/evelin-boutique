import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {parse as parseJS} from 'acorn'
import {parse as parseHTML} from 'parse5'
import {catalogFile,catalogDeclarations,digest,readSite} from './catalogo/model.mjs'
import {canaisHero,paletasHero,selecionarDestaquesHero,textoSobreFundoHero} from '../src/shared/hero.ts'

// Compatibilidade de auditoria com a V2. O navegador da V3 carrega JSON separado.
export async function readBrowserSource(root) {
 const runtime=await fs.readFile(path.join(root,'script.js'),'utf8')
 const file=catalogFile(root)
 if(file==='script.js')return runtime
 const declarations=catalogDeclarations(readSite(await fs.readFile(path.join(root,file),'utf8')))
 const hero=[canaisHero,selecionarDestaquesHero,textoSobreFundoHero].map(fn=>fn.toString()).join('\n')
 return declarations+'const paletasHero = '+JSON.stringify(paletasHero)+'\n'+hero+'\n'+runtime
}
const sourceBytes=async(root,file)=>file==='script.js'?Buffer.from(await readBrowserSource(root)):fs.readFile(path.join(root,file))

const entrypoints=['CNAME','index.html','script.js','style.css']
const forbiddenPath=/(?:^|\/)(?:tests?|verificacao|fixtures?|scripts|data|node_modules|vendor|snapshots?|logs?)(?:\/|$)|(?:-original\.|\.(?:log|csv|json|mjs|map|tmp|part|zip|md)$)/iu
const forbiddenText=/precoBase|precoFornecedor|supplierPrice|supplierCost|C:[\\/]Users[\\/]|verificacao[\\/]|catalog-history\.json|\busa Laisa\b|(?:tests|fixtures|scripts)[\\/][\w.-]+\.(?:mjs|json)/iu
const secretPattern=/(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:password|passwd|api[_-]?key|access[_-]?token|secret|authorization|cookie)\b\s*[:=]\s*["'`][^"'`\r\n]{8,}["'`])/u
export function auditPublicBytes(file,bytes){
 const text=bytes.toString('utf8')
 assert(!secretPattern.test(text),'Possível segredo no artefato: '+file)
 assert(!/C:[\\/]Users[\\/]/iu.test(text),'Caminho pessoal no artefato: '+file)
 return true
}
const normalized=file=>file.split(path.sep).join('/')
const safe=file=>typeof file==='string'&&!path.posix.isAbsolute(file)&&!file.includes('\\')&&!file.split('/').some(part=>!part||part==='.'||part==='..')
export function repositoryFiles(root){return [...new Set(execFileSync('git',['ls-files','--cached','--others','--exclude-standard','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean))].sort()}
function walkJS(node,visit){if(!node||typeof node!=='object')return;visit(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(v=>walkJS(v,visit));else if(value&&typeof value==='object')walkJS(value,visit)}
function walkHTML(node,visit){visit(node);for(const child of node.childNodes||[])walkHTML(child,visit)}
function asset(reference){
 const value=reference.trim()
 if(value.startsWith('assets/'))return value.split(/[?#]/u)[0]
 if(value.startsWith('https://evelinboutiquedelivery.com.br/assets/'))return new URL(value).pathname.slice(1)
 return null
}
/** The browser entrypoints and their actual asset references form the allowlist. */
export async function publicFiles(root){
 const files=new Set(entrypoints),add=value=>{const file=asset(value);if(file){assert(safe(file)&&!forbiddenPath.test(file),'Asset público inválido: '+file);files.add(file)}}
 const [js,html,css]=await Promise.all([readBrowserSource(root),...['index.html','style.css'].map(file=>fs.readFile(path.join(root,file),'utf8'))])
 walkJS(parseJS(js,{ecmaVersion:'latest'}),node=>{if(node.type==='Literal'&&typeof node.value==='string')add(node.value)})
 walkHTML(parseHTML(html),node=>{for(const attr of node.attrs||[])if(['src','href','content','poster'].includes(attr.name))add(attr.value)})
 for(const match of css.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/gu))add(match[1])
 for(const optional of ['favicon.ico','manifest.webmanifest','robots.txt','sitemap.xml']){
  // Optional public entrypoints must be explicitly referenced by the page, except robots/sitemap.
  if((html.includes(optional)||['robots.txt','sitemap.xml'].includes(optional))&&await fs.stat(path.join(root,optional)).then(s=>s.isFile(),()=>false))files.add(optional)
 }
 for(const file of files){const stat=await fs.lstat(path.join(root,file));assert(stat.isFile()&&!stat.isSymbolicLink(),'Arquivo público não é arquivo regular: '+file)}
 return [...files].sort()
}
export function parsePagesConfig(text){
 // Deliberately accept only literal directory/path exclusions: no includes, Liquid or plugins.
 const meaningful=text.split(/\r?\n/u).map(line=>line.trim()).filter(line=>line&&!line.startsWith('#'))
 assert.equal(meaningful.shift(),'exclude:','Configuração do Pages deve conter somente exclusões explícitas.')
 return meaningful.map(line=>{assert(line.startsWith('- '),'Configuração do Pages não reconhecida.');const file=JSON.parse(line.slice(2));assert(safe(file),'Exclusão inválida.');return file})
}
function excluded(file,exclusions){return file.split('/').some(part=>/^[_.#]|~$/u.test(part))||file.startsWith('node_modules/')||file.startsWith('vendor/')||exclusions.some(dir=>file===dir||file.startsWith(dir+'/'))}
export async function validatePagesSource(root,allowed=undefined){
 allowed??=await publicFiles(root)
 assert(!await fs.stat(path.join(root,'.nojekyll')).then(()=>true,()=>false),'O bypass .nojekyll desativaria as exclusões de segurança.')
 const exclusions=parsePagesConfig(await fs.readFile(path.join(root,'_config.yml'),'utf8'))
 for(const dir of ['tests','scripts','data','verificacao','node_modules'])assert(exclusions.includes(dir),'Diretório interno sem exclusão estrutural: '+dir)
 const eligible=repositoryFiles(root).filter(file=>!excluded(file,exclusions)).sort()
 assert.deepEqual(eligible,allowed,'A saída prevista do Pages difere da allowlist. Arquivo novo desconhecido deve ser revisado antes de publicar.')
 return {allowed,exclusions,eligible}
}
export function auditPublicText(file,text){
 auditPublicBytes(file,Buffer.from(text))
 assert(!forbiddenPath.test(file),'Caminho interno no artefato: '+file)
 assert(!forbiddenText.test(text),'Informação interna no artefato: '+file)
 if(file==='script.js'){
  const site=readSite(text)
  for(const p of site.products){
   assert.equal(p.preco,null,'Campo legado de preço alterado.')
   for(const key of Object.keys(p))assert(!/base|supplier|custo|fornecedor(?!$)/iu.test(key),'Campo de custo interno: '+key)
   for(const v of p.variacoes||[])for(const key of Object.keys(v))assert(!/base|supplier|custo/iu.test(key),'Campo interno na opção: '+key)
  }
 }
 return true
}
async function directoryFiles(directory,prefix=''){
 const result=[]
 for(const entry of await fs.readdir(directory,{withFileTypes:true})){
  const name=prefix+entry.name,full=path.join(directory,entry.name),stat=await fs.lstat(full)
  assert(!stat.isSymbolicLink(),'Link simbólico proibido no artefato.')
  if(entry.isDirectory())result.push(...await directoryFiles(full,name+'/'))
  else {assert(stat.isFile());result.push(name)}
 }
 return result.sort()
}
export async function validateArtifact(root,directory){
 const allowed=await publicFiles(root),actual=await directoryFiles(directory)
 assert.deepEqual(actual,allowed,'Conteúdo inesperado/ausente no diretório final de publicação.')
 const manifest=[]
 for(const file of actual){
  assert(!forbiddenPath.test(file),'Arquivo interno no artefato: '+file)
  const bytes=await fs.readFile(path.join(directory,file)),source=await sourceBytes(root,file)
  auditPublicBytes(file,bytes)
  assert.equal(digest(bytes),digest(source),'Arquivo de publicação difere da fonte aprovada: '+file)
  if(/\.(?:html|css|js|svg|txt|xml|webmanifest)$/iu.test(file)||file==='CNAME')auditPublicText(file,bytes.toString('utf8'))
  manifest.push({file,bytes:bytes.length,sha256:digest(bytes)})
 }
 return {files:manifest.length,bytes:manifest.reduce((n,f)=>n+f.bytes,0),manifest}
}
export async function buildPublicSite(root,directory){
 root=path.resolve(root);directory=path.resolve(directory)
 const relative=normalized(path.relative(root,directory))
 assert(relative.startsWith('verificacao/')&&safe(relative),'Saída deve ficar na pasta local ignorada verificacao/.')
 assert.equal(execFileSync('git',['check-ignore',relative],{cwd:root,encoding:'utf8'}).trim(),relative)
 const {allowed}=await validatePagesSource(root)
 await assert.rejects(fs.access(directory),{code:'ENOENT'},'Não sobrescrever um artefato existente.')
 // Validate all text before writing any output.
 for(const file of allowed){const bytes=await sourceBytes(root,file);auditPublicBytes(file,bytes);if(/\.(?:html|css|js|svg|txt|xml|webmanifest)$/iu.test(file)||file==='CNAME')auditPublicText(file,bytes.toString('utf8'))}
 await fs.mkdir(directory,{recursive:true})
 for(const file of allowed){const target=path.join(directory,file);await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,await sourceBytes(root,file),{flag:'wx'})}
 return validateArtifact(root,directory)
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const output=process.argv[2]
 assert(output,'Informe um diretório novo dentro de verificacao/.')
 const report=await buildPublicSite(process.cwd(),output)
 console.log(JSON.stringify({directory:output,files:report.files,bytes:report.bytes}))
}
