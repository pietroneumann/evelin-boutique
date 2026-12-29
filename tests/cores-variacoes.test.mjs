import {readBrowserSource} from '../scripts/site-publico.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import {parse} from 'acorn'
import {readSite,productId,validateProducts} from '../scripts/catalogo/model.mjs'
import {validateProductVariations} from '../scripts/catalogo/variacoes.mjs'

const source=await readBrowserSource(process.cwd()),site=readSite(source)
const history=JSON.parse(await fs.readFile(new URL('../data/catalog-history.json',import.meta.url),'utf8'))
const ast=parse(source,{ecmaVersion:'latest'})
const definitions=ast.body.filter(n=>n.type==='FunctionDeclaration').map(n=>source.slice(n.start,n.end)).join('\n')
const plain=value=>JSON.parse(JSON.stringify(value))
function runtime(data=structuredClone(site.products),aliases=structuredClone(site.consolidatedProducts)){
 const context=vm.createContext({produtos:data,consolidadosPorId:new Map(aliases.map(a=>[a.id,a])),produtosPorId:new Map(data.map(p=>[productId(p,data),p])),contagemCodigos:new Map(),campanhaBlackFriday:{ativa:false,desconto:15},sacola:[],limiteRecentes:8,URL,location:{href:'https://evelinboutiquedelivery.com.br/'}})
 vm.runInContext(definitions,context)
 return context
}
const first=site.products.find(p=>p.variacoes?.length>=3),two=site.products.find(p=>p.variacoes?.length===2)
const item=(p,v,size,quantity=1)=>({id:p.identityKey,variacaoId:v.id,tamanho:size,quantidade:quantity})

test('catálogo, histórico, arquivos e estados consolidados mantêm balanço sem duplicar IDs',async()=>{
 const counts=validateProducts(site.products,history)
 const archived=history.products.filter(p=>p.archivedAt),consolidated=history.products.filter(p=>p.consolidatedInto)
 assert.equal(counts.total+archived.length+consolidated.length,history.products.length)
 assert.equal(site.archivedProducts.length,archived.length)
 assert.equal(site.consolidatedProducts.length,consolidated.length)
 assert.equal(history.reconciliation.automaticArchivingEnabled,false)
 assert.equal(counts.blackFriday,0)
 assert.ok(site.products.every(p=>p.disponivel===true&&p.preco===null))
 for(const p of site.products){validateProductVariations(p);for(const image of [p.imagem,...(p.variacoes||[]).map(v=>v.imagem).filter(Boolean)])assert.ok((await fs.stat(new URL('../'+image,import.meta.url))).size>0)}
})

test('Telma 00179 e Sabrina 00165 são registros independentes, sem códigos cruzados',()=>{
 const telma=site.products.find(p=>p.codigoFornecedor==='00179'),sabrina=site.products.find(p=>p.codigoFornecedor==='00165')
 assert.equal(telma.nome,'Saia Telma Plus Size');assert.equal(sabrina.nome,'Saia Sabrina')
 assert.equal(telma.tamanhos,null);assert.deepEqual(sabrina.tamanhos,['P','M','GG'])
 assert.equal(telma.precoRegular,123.31);assert.equal(sabrina.precoRegular,138.51)
 assert.notEqual(telma.identityKey,sabrina.identityKey)
 assert.ok(site.products.some(p=>p.slug==='saia-sabrina'&&p.codigoFornecedor===null))
 assert.equal(telma.novidade,false);assert.equal(sabrina.novidade,false)
})

test('produto sem variações e produto com uma opção preservam funcionamento',()=>{
 const c=runtime(),p=site.products.find(p=>!p.variacoes)
 assert.deepEqual(c.produtoDaVariacao(p),p)
 const single={...p,variacoes:[{id:'unica',nome:'Variação 1',imagem:null,tamanhos:null,codigoFornecedor:null,precoRegular:null,sourceIdentity:'confirmada'}]}
 assert.equal(validateProductVariations(single),true)
 const display=c.produtoDaVariacao(single)
 assert.equal(display.imagem,p.imagem);assert.equal(display.tamanhos,null);assert.equal(c.obterPrecos(display),null)
})

test('duas e três ou mais cores possuem IDs, fotos e grades independentes',()=>{
 assert.ok(two&&first)
 const c=runtime()
 for(const p of [two,first])for(const v of p.variacoes){const display=c.produtoDaVariacao(p,v.id);assert.equal(display.imagem,v.imagem||p.imagem);assert.deepEqual(display.tamanhos,v.tamanhos);assert.equal(display.identityKey,p.identityKey)}
})

test('variação sem imagem própria mantém a imagem principal sem inventar fotografia',()=>{
 const c=runtime(),p={...first,variacoes:first.variacoes.map((v,i)=>i===1?{...v,imagem:null}:v)}
 assert.equal(c.produtoDaVariacao(p,p.variacoes[1].id).imagem,p.imagem)
})

test('tamanho válido depende da opção; filtro usa a união das grades sem inventar tamanhos',()=>{
 const c=runtime(),p=site.products.find(p=>p.slug==='vestido-julieta')
 assert.deepEqual(p.variacoes.map(v=>v.tamanhos),[['EXG'],['M','EXG']])
 assert.equal(c.tamanhoValido(c.produtoDaVariacao(p,p.variacoes[0].id),'M'),false)
 assert.equal(c.tamanhoValido(c.produtoDaVariacao(p,p.variacoes[1].id),'M'),true)
 assert.ok(c.selecionarProdutos(undefined,'julieta',false,'M').some(candidate=>candidate.identityKey===p.identityKey))
 assert.ok(c.tamanhosDoModelo(p).includes('M'))
})

test('sacola mantém duas cores como linhas separadas e recompõe preços e fotos confiáveis',()=>{
 const c=runtime(),p=first,[a,b]=p.variacoes
 const result=c.validarSacola([item(p,a,a.tamanhos?.[0]??null,2),item(p,b,b.tamanhos?.[0]??null,3)])
 assert.equal(result.length,2);assert.notEqual(result[0].variacaoId,result[1].variacaoId)
 assert.equal(result[0].preco,Math.round(a.precoRegular*100));assert.equal(result[1].imagem,b.imagem||p.imagem)
 assert.equal(c.resumirSacola(result).total,Math.round(a.precoRegular*100)*2+Math.round(b.precoRegular*100)*3)
 assert.deepEqual(plain(c.validarSacola(JSON.parse(JSON.stringify(result)))),plain(result))
})

test('sacola não confia em cor, foto ou preço adulterados no localStorage',()=>{
 const c=runtime(),p=first,v=p.variacoes[0]
 const restored=c.validarSacola([{...item(p,v,v.tamanhos?.[0]??null),cor:'inventada',preco:1,imagem:'externa'}])[0]
 assert.equal(restored.cor,v.nome);assert.equal(restored.preco,Math.round(v.precoRegular*100));assert.equal(restored.imagem,v.imagem||p.imagem)
 assert.equal(c.validarSacola([{...item(p,v,v.tamanhos?.[0]??null),variacaoId:'nao-existe'}]).length,0)
})

test('mensagens individual e coletiva informam cor, tamanho, quantidade e somente preço público regular',()=>{
 const c=runtime(),p=first,v=p.variacoes[1],display=c.produtoDaVariacao(p,v.id)
 const message=c.criarMensagem(display,v.tamanhos?.[0]??null)
 assert.ok(message.includes('Cor: '+v.nome));assert.ok(message.includes('?produto='+p.slug));assert.ok(!message.includes('Black Friday'))
 const bag=c.validarSacola([item(p,v,v.tamanhos?.[0]??null,3)]),collective=c.criarMensagemSacola(bag)
 assert.ok(collective.includes('3x '+p.nome));assert.ok(collective.includes('Cor: '+v.nome))
 assert.ok(collective.includes(c.moeda(Math.round(v.precoRegular*100)*3)))
 assert.ok(!/precoBase|fornecedor|15% OFF/u.test(collective))
})

test('favoritos, recentes e sacola de IDs consolidados migram para produto e cor de destino',()=>{
 const c=runtime()
 for(const alias of site.consolidatedProducts){
  const p=site.products.find(p=>p.identityKey===alias.produtoId),v=p.variacoes.find(v=>v.id===alias.variacaoId)
  assert.deepEqual([...c.validarFavoritos([alias.id,p.identityKey])],[p.identityKey])
  assert.deepEqual(plain(c.validarRecentes([alias.id,p.identityKey])),[p.identityKey])
  const saved=c.validarSacola([{id:alias.id,tamanho:v.tamanhos?.[0]??null,quantidade:2}])[0]
  assert.equal(saved.id,p.identityKey);assert.equal(saved.variacaoId,v.id)
  const record=history.products.find(r=>r.id===alias.id)
  assert.equal(record.snapshot.slug,alias.slug);assert.equal(record.consolidatedInto,p.identityKey)
 }
})

test('grade antiga incompatível vira consulta explícita, sem anunciar tamanho indisponível',()=>{
 const c=runtime(),p=first,v=p.variacoes[0]
 const saved=c.validarSacola([item(p,v,'nao-existe')])[0]
 assert.equal(saved.tamanho,null);assert.equal(saved.consultarTamanho,true)
 assert.ok(c.criarMensagemSacola([saved]).includes('tamanho a consultar'))
})

test('retirados têm snapshot restaurável e não continuam no catálogo ou nas escolhas',()=>{
 const c=runtime()
 for(const record of history.products.filter(r=>r.archivedAt)){
  assert.equal(record.archiveReason,'ausente-na-fonte');assert.ok(record.snapshot.imagem)
  assert.equal(site.products.some(p=>p.identityKey===record.id),false)
  assert.equal(c.validarFavoritos([record.id]).size,0)
  assert.equal(c.validarSacola([{id:record.id,tamanho:'P',quantidade:1}]).length,0)
 }
})

test('validação de variações rejeita duplicação, falta de ocorrência, grade e imagem inválidas',()=>{
 const p=structuredClone(first)
 for(const mutate of [q=>q.variacoes.push({...q.variacoes[0]}),q=>q.variacoes[0].tamanhos=['M','M'],q=>q.variacoes[0].sourceIdentity='',q=>q.variacoes[0].imagem='https://externo/imagem.jpg',q=>q.variacoes[0].precoRegular=-1]){
  const invalid=structuredClone(p);mutate(invalid);assert.throws(()=>validateProductVariations(invalid))
 }
})

test('omissões históricas não criam lançamento, campanha ou entrega rápida',()=>{
 const audit=history.manualAudits.find(a=>a.id==='auditoria-manual-2026-12-02')
 assert.ok(audit&&audit.added.length>0)
 for(const id of audit.added){const p=site.products.find(p=>p.identityKey===id);assert.ok(p);assert.equal(p.novidade,false);assert.equal(p.blackFriday,false);assert.equal(p.entregaRapida,false)}
 assert.equal(site.products.filter(p=>p.entregaRapida).length,15)
 assert.ok(site.products.every(p=>p.blackFriday===false))
})

test('grade ausente de uma cor não é emprestada da outra opção do mesmo modelo',()=>{
 const data=structuredClone(site.products),p=data.find(p=>p.slug==='blusa-betania-2')
 assert.ok(p&&p.variacoes.length===2)
 // Grade sintética: a regra precisa valer mesmo quando nenhuma peça real está sem grade.
 p.tamanhos=['50'];p.variacoes[0].tamanhos=['50'];p.variacoes[1].tamanhos=null
 const c=runtime(data)
 const view=c.produtoDaVariacao(p,p.variacoes[1].id)
 assert.equal(c.tamanhoValido(view,'50'),false)
 assert.equal(c.validarSacola([item(p,p.variacoes[1],'50')])[0].tamanho,null)
})

test('diferenças de preço por opção são preservadas na sacola e no subtotal',()=>{
 const c=runtime(),p=site.products.find(p=>p.slug==='saia-marly')
 assert.ok(new Set(p.variacoes.map(v=>v.precoRegular)).size>1)
 const saved=c.validarSacola(p.variacoes.map(v=>item(p,v,v.tamanhos?.[0]??null,2)))
 assert.equal(saved.length,p.variacoes.length)
 assert.equal(c.resumirSacola(saved).total,p.variacoes.reduce((n,v)=>n+Math.round(v.precoRegular*100)*2,0))
})

test('fotos adicionais não viram cores e homônimos de construções distintas não são fundidos',()=>{
 assert.equal(site.products.find(p=>p.slug==='saia-bela').variacoes,undefined)
 const brendas=site.products.filter(p=>p.nome==='Vestido Brenda')
 assert.equal(brendas.length,3);assert.equal(new Set(brendas.map(p=>p.identityKey)).size,3)
 assert.ok(brendas.every(p=>!p.variacoes))
})

test('referências confirmadas por cor permanecem no mapa de deduplicação sem preencher códigos legados',()=>{
 for(const p of site.products)for(const v of p.variacoes||[]){
  if(!v.codigoFornecedor)continue
  const identity=history.sourceIdentities.identities.find(identity=>identity.id===p.identityKey)
  assert.ok(identity.references.includes(v.codigoFornecedor))
  assert.ok(identity.occurrenceBindings.some(o=>'ocorrencia:'+o.sourceKey===v.sourceIdentity))
 }
 const marly=site.products.find(p=>p.slug==='saia-marly')
 assert.equal(marly.codigoFornecedor,null)
 assert.ok(marly.variacoes.some(v=>v.codigoFornecedor==='01330'))
})
