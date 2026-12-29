import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {publicFiles,validatePagesSource,parsePagesConfig,auditPublicText,buildPublicSite,validateArtifact} from '../scripts/site-publico.mjs'
const root=process.cwd()
test('Pages exclui diretórios internos e sua superfície corresponde à allowlist de assets ativos',async()=>{
 const result=await validatePagesSource(root)
 assert(result.allowed.includes('assets/imagens/produtos/vestido-carmita-81477ad2e932.jpg'))
 assert(!result.allowed.includes('assets/imagens/banner-vestido-rejane.png'))
 assert(!result.eligible.some(file=>/^(?:tests|scripts|data|verificacao)\//u.test(file)))
})
test('configurações capazes de sobrepor exclusões são rejeitadas',()=>{
 for(const text of ['include:\n - tests','exclude:\n - "tests"\ninclude:\n - tests','exclude:\n - "../segredo"'])assert.throws(()=>parsePagesConfig(text))
})
test('textos públicos rejeitam custo, fixtures e caminhos locais inclusive em comentários',()=>{
 for(const text of ['// precoBase: 99.90','// supplierPriceCents=9990','/* C:/Users/pietr/arquivo */','verificacao/segredo.csv','tests/fonte.test.mjs','usa Laisa'])assert.throws(()=>auditPublicText('script.js',text))
 assert(auditPublicText('index.html','<p>Preço público R$ 284,81</p>'))
})
test('arquivos internos, fontes auxiliares e originais nunca são assets públicos válidos',()=>{
 for(const file of ['tests/fonte.test.mjs','fixtures/custo.json','verificacao/resumo.html','data/catalog-history.json','scripts/auditoria.mjs','assets/imagens/foto-original.jpg','debug.log'])assert.throws(()=>auditPublicText(file,''))
})
test('artefato final usa só arquivos permitidos e detecta inclusões internas posteriores',async t=>{
 await fs.mkdir('verificacao/testes-site-publico',{recursive:true})
 const temporary=await fs.mkdtemp('verificacao/testes-site-publico/teste-'),directory=path.join(temporary,'publico')
 t.after(()=>fs.rm(temporary,{recursive:true,force:true,maxRetries:3,retryDelay:300}))
 const result=await buildPublicSite(root,directory)
 assert.equal(result.files,(await publicFiles(root)).length)
 assert.deepEqual(result.manifest.map(f=>f.file),await publicFiles(root))
 await fs.mkdir(path.join(directory,'tests'))
 await fs.writeFile(path.join(directory,'tests/fonte.test.mjs'),'// fixture que não pode ser publicada')
 await assert.rejects(validateArtifact(root,directory),/Conteúdo inesperado/u)
})
