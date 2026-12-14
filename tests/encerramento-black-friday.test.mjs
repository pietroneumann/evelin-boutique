import {readBrowserSource} from '../scripts/site-publico.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import {parse} from 'acorn'
import {parse as parseHTML} from 'parse5'
import {readProducts,readSite,productId,promotionalCents,validateProducts,isBlackFridayEnabled} from '../scripts/catalogo/model.mjs'

const source=await readBrowserSource(process.cwd())
const history=JSON.parse(await fs.readFile(new URL('../data/catalog-history.json',import.meta.url),'utf8'))
const products=readProducts(source),ast=parse(source,{ecmaVersion:'latest'})
const campaignNode=ast.body.flatMap(n=>n.type==='VariableDeclaration'?n.declarations:[]).find(n=>n.id.name==='campanhaBlackFriday').init
const campaign=vm.runInNewContext('('+source.slice(campaignNode.start,campaignNode.end)+')')
const functions=['identificarProduto','estaDisponivel','obterPrecos','moeda','resumirSacola','normalizarTexto','slugProduto','linkProduto','criarMensagem','criarMensagemSacola','tamanhoValido','validarSacola','resolverProdutoId','variacoesDoProduto','produtoDaVariacao','produtoDoItem','dadosDaCor']
function runtime(){
    const data=structuredClone(products)
    const context=vm.createContext({campanhaBlackFriday:{...campaign},produtos:data,produtosPorId:new Map(data.map(p=>[productId(p,data),p])),
        contagemCodigos:new Map(),consolidadosPorId:new Map(readSite(source).consolidatedProducts.map(alias=>[alias.id,alias])),sacola:[],URL,location:{href:'https://evelinboutiquedelivery.com.br/'}})
    for(const name of functions){const node=ast.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name);assert.ok(node,name);vm.runInContext(source.slice(node.start,node.end),context)}
    return {context,products:data}
}
const cents=product=>Math.round(product.precoRegular*100)

test('catálogo real encerra a campanha sem produtos, valores promocionais ou disponibilidade bloqueada',()=>{
    assert.equal(campaign.ativa,false)
    assert.equal(history.campaigns.blackFriday.active,false)
    assert.equal(isBlackFridayEnabled(history),false)
    assert.equal(products.length,history.products.filter(record=>!record.archivedAt&&!record.consolidatedInto).length)
    assert.ok(products.every(p=>p.blackFriday===false&&p.precoBlackFriday===null&&p.disponivel===true))
    assert.equal(validateProducts(products,history).blackFriday,0)
})

test('filtro da campanha encerrada fica oculto e desabilitado, preservando os demais controles',async()=>{
    const document=parseHTML(await fs.readFile(new URL('../index.html',import.meta.url),'utf8'))
    const find=(node,id)=>node.attrs?.some(a=>a.name==='id'&&a.value===id)?node:(node.childNodes||[]).map(child=>find(child,id)).find(Boolean)
    const checkbox=find(document,'filtro-black-friday')
    assert.ok(checkbox.attrs.some(a=>a.name==='disabled'))
    assert.ok(checkbox.parentNode.attrs.some(a=>a.name==='hidden'))
    assert.ok(find(document,'filtro-novidades'));assert.ok(find(document,'filtro-tamanho'))
    const html=await fs.readFile(new URL('../index.html',import.meta.url),'utf8')
    assert.ok(!html.includes('aproveite a Black Friday'))
})

test('todos os preços conhecidos usam o regular e desconhecidos continuam a consultar',()=>{
    const {context,products:data}=runtime()
    for(const p of data){const display=context.produtoDaVariacao(p),values=context.obterPrecos(p);if(display.precoRegular===null)assert.equal(values,null);else{
        assert.equal(values.regular,cents(display));assert.equal(values.atual,cents(display));assert.equal(values.promocional,null)
        assert.equal(promotionalCents(p),null)
    }}
})

test('campanha inativa ignora flag e preço promocional antigos em um objeto de sessão',()=>{
    const {context,products:data}=runtime(),p=data.find(p=>p.precoRegular!==null&&!p.novidade)
    const stale={...p,blackFriday:true,precoBlackFriday:1}
    const value=context.obterPrecos(stale)
    assert.equal(value.atual,cents(p));assert.equal(value.promocional,null)
})

test('sacola persistida somente com IDs, tamanhos e quantidades passa a somar o preço regular',()=>{
    const {context,products:data}=runtime(),known=data.filter(p=>p.precoRegular!==null).slice(0,2)
    const saved=known.map((p,index)=>({id:productId(p,data),tamanho:p.tamanhos?.[0]??null,quantidade:index+2}))
    const restored=context.validarSacola(JSON.parse(JSON.stringify(saved)))
    assert.equal(restored.length,2)
    const summary=context.resumirSacola(restored)
    assert.equal(summary.total,known.reduce((total,p,index)=>total+cents(p)*(index+2),0))
    assert.equal(summary.consultar,0);assert.equal(summary.indisponiveis,0)
})

test('WhatsApp individual identifica a variante e informa apenas o preço regular',()=>{
    const {context,products:data}=runtime(),alias=readSite(source).consolidatedProducts.find(alias=>alias.slug==='conjunto-tamy-2')
    const p=alias?context.produtoDaVariacao(data.find(p=>productId(p,data)===alias.produtoId),alias.variacaoId):data.find(p=>p.slug==='conjunto-tamy-2')
    assert.ok(p)
    const message=context.criarMensagem(p)
    assert.ok(message.includes(p.nome));assert.ok(message.includes(context.moeda(cents(p))))
    assert.ok(message.includes('?produto='+p.slug))
    if(alias)assert.ok(message.includes('Cor: '+p.corSelecionada))
    assert.ok(!/Black Friday|15% OFF/u.test(message))
})

test('WhatsApp coletivo usa regulares e separa Consultar preço sem desconto residual',()=>{
    const {context,products:data}=runtime(),known=data.find(p=>p.slug==='conjunto-laura-2'),unknown=data.find(p=>p.precoRegular===null)
    const bag=[{id:productId(known,data),tamanho:known.tamanhos[0],quantidade:3},{id:productId(unknown,data),tamanho:unknown.tamanhos?.[0]??null,quantidade:1}]
    context.sacola=bag
    const message=context.criarMensagemSacola(bag),summary=context.resumirSacola(bag)
    assert.equal(summary.total,cents(known)*3);assert.equal(summary.consultar,1)
    assert.ok(message.includes(context.moeda(cents(known)*3)))
    assert.ok(message.includes('Consultar preço'));assert.ok(message.includes('?produto=conjunto-laura-2'))
    assert.ok(!/Black Friday|15% OFF/u.test(message))
})

test('validação rejeita reativação de produto ou preço promocional com campanha encerrada',()=>{
    const p=products.find(p=>!p.novidade&&p.precoRegular!==null)
    const change=values=>products.map(current=>current===p?{...p,...values}:current)
    assert.throws(()=>validateProducts(change({blackFriday:true}),history),/Campanha encerrada/u)
    assert.throws(()=>validateProducts(change({precoBlackFriday:1}),history),/Campanha encerrada/u)
    const invalid=structuredClone(history);invalid.campaigns.blackFriday.active='false'
    assert.throws(()=>validateProducts(products,invalid),/Estado da campanha/u)
})
