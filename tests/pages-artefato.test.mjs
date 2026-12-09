import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {assertArtifactPages,checkArtifactPages} from '../scripts/pages-configuracao.mjs'
import {execFileSync} from 'node:child_process'
import {auditPublicBytes} from '../scripts/site-publico.mjs'
test('Pages exige origem workflow e mantém domínio e HTTPS; legacy não passa silenciosamente',()=>{
 const pages={build_type:'workflow',cname:'evelinboutiquedelivery.com.br',https_enforced:true},repo={default_branch:'main'}
 assert.doesNotThrow(()=>assertArtifactPages(pages,repo))
 for(const changed of [{...pages,build_type:'legacy'},{...pages,cname:'outro.example'},{...pages,https_enforced:false}])assert.throws(()=>assertArtifactPages(changed,repo))
})
test('workflow envia somente o diretório produzido pela allowlist e confere configuração/commit antes do deploy',async()=>{
 const yml=await fs.readFile('.github/workflows/publicar-site.yml','utf8')
 assert.match(yml,/run: npm run site:build/u)
 assert.match(yml,/uses: actions\/upload-pages-artifact@[a-f0-9]{40}/u)
 assert.match(yml,/path: verificacao\/publicacao\/site/u)
 assert.match(yml,/uses: actions\/deploy-pages@[a-f0-9]{40}/u)
 assert.equal((yml.match(/run: node scripts\/pages-configuracao\.mjs/gu)||[]).length,2)
 assert(!/path: \.\s*$/mu.test(yml));assert(!/jekyll-build-pages|pages\/builds/u.test(yml))
 assert.match(yml,/persist-credentials: false/u)
})
test('catálogo semanal chama publicação restrita com commit explícito, sem solicitar build da raiz',async()=>{
 const [workflow,publisher]=await Promise.all(['.github/workflows/atualizar-catalogo.yml','scripts/catalogo/publicar.mjs'].map(f=>fs.readFile(f,'utf8')))
 assert.match(workflow,/uses: \.\/\.github\/workflows\/publicar-site\.yml/u)
 assert.match(workflow,/commit: \$\{\{ needs\.atualizar\.outputs\.commit \}\}/u)
 assert(!publisher.includes("api('/pages/builds'"));assert.match(workflow,/id-token: write/u)
})
test('scanner recusa tokens, chaves, credenciais e caminhos pessoais inclusive dentro de metadados de imagem',()=>{
 const samples=['ghp_'+'a'.repeat(36),'github_pat_'+'b'.repeat(50),'AKIA'+'C'.repeat(16),'-----BEGIN PRIVATE KEY-----',"api_key = 'credencial-de-teste'",'C:\\Users\\pietr\\arquivo']
 for(const secret of samples)assert.throws(()=>auditPublicBytes('assets/imagens/foto.png',Buffer.concat([Buffer.from([137,80,78,71]),Buffer.from(secret)])))
 assert(auditPublicBytes('assets/imagens/foto.png',Buffer.from([137,80,78,71])))
})
test('preflight do artefato confere o commit atual e usa somente GET; falha em main divergente',async()=>{
 const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),before={repo:process.env.GITHUB_REPOSITORY,ref:process.env.GITHUB_REF}
 process.env.GITHUB_REPOSITORY='pietroneumann/evelin-boutique';process.env.GITHUB_REF='refs/heads/main'
 try{
  const pages={build_type:'workflow',cname:'evelinboutiquedelivery.com.br',https_enforced:true},requests=[]
  const fetchImpl=async(url,options)=>{requests.push({url,method:options.method||'GET'});return {status:200,json:async()=>url.endsWith('/pages')?pages:url.endsWith('/commits/main')?{sha}:{default_branch:'main'}}}
  assert.equal((await checkArtifactPages({sha,fetchImpl,token:''})).sha,sha)
  assert(requests.every(request=>request.method==='GET'))
  await assert.rejects(checkArtifactPages({sha:'0'.repeat(40),fetchImpl,token:''}),/main mudou/)
 }finally{
  if(before.repo===undefined)delete process.env.GITHUB_REPOSITORY;else process.env.GITHUB_REPOSITORY=before.repo
  if(before.ref===undefined)delete process.env.GITHUB_REF;else process.env.GITHUB_REF=before.ref
 }
})
