import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {parse} from 'acorn'
import {SOURCE_URL,digest,readSite,readProducts,writeProducts,productId,productSlug,stabilizeProductIdentities,allocateProductSlug,validateProducts,assertRuntimeUnchanged} from '../scripts/catalogo/model.mjs'

const product=(nome,filename,code=null,fast=false)=>({nome,codigoFornecedor:code,categoria:'Vestidos',preco:null,precoRegular:190,precoBlackFriday:null,tamanhos:['P','M'],cores:null,novidade:false,blackFriday:true,disponivel:true,entregaRapida:fast,imagem:'assets/imagens/produtos/'+filename})
function state(){
    const products=stabilizeProductIdentities([product('Vestido Igual','igual-a.jpg','0001',true),product('Vestido Igual','igual-b.jpg','0002'),product('Vestido Outro','outro.jpg','0003')])
    const ids=products.map(p=>productId(p,products))
    const history={schemaVersion:1,source:{url:SOURCE_URL},baseline:{productCount:3,fastDeliveryIds:[ids[0]]},batches:[{id:'legado',legacy:true,productIds:ids}],products:products.map((p,index)=>({id:ids[index],nome:p.nome,publicSlug:p.slug,batchIds:['legado'],evidence:{imageSha256:digest(p.imagem),imageUrls:[],sourceKeys:[]},blackFridayEligible:true}))}
    return {products,history}
}
function archive(input,index=0){
    const next=structuredClone(input),old=next.products[index],id=productId(old,next.products)
    next.products.splice(index,1)
    Object.assign(next.history.products.find(record=>record.id===id),{archivedAt:'2026-11-29T12:00:00.000Z',archiveReason:'ausente-na-fonte',snapshot:old,publicSlug:old.slug})
    return next
}
const source=products=>'// manter antes\nlet produtos = '+JSON.stringify(products,null,4)+'\nlet produtosArquivados = []\nconst WHATSAPP_NUMBER = \'5511927322981\'\nfunction codigoIntacto() { return true }\n'

test('fixar identidade e slug preserva todos os IDs e links legados',()=>{
    const before=[product('Vestido Igual','a.jpg'),product('Vestido Igual','b.jpg')]
    const fixed=stabilizeProductIdentities(before)
    fixed.forEach((p,index)=>{assert.equal(productId(p,fixed),productId(before[index],before));assert.equal(productSlug(p,fixed),productSlug(before[index],before))})
    assert.deepEqual(before.map(p=>Object.hasOwn(p,'identityKey')),[false,false])
})

test('duas variantes com mesmo título têm identidades e deep links independentes',()=>{
    const one={...product('Conjunto Pamela','pamela-a.jpg'),identityKey:'variante:a',slug:'conjunto-pamela-a'}
    const two={...product('Conjunto Pamela','pamela-b.jpg'),identityKey:'variante:b',slug:'conjunto-pamela-b'}
    assert.notEqual(productId(one,[one,two]),productId(two,[one,two]))
    assert.notEqual(productSlug(one,[one,two]),productSlug(two,[one,two]))
    assert.equal(productId({...one,nome:'Título corrigido'},[one,two]),'variante:a')
})

test('arquivar o primeiro homônimo não renumera o link do segundo',()=>{
    const before=state(),next=archive(before)
    assert.equal(productSlug(next.products[0],next.products),'vestido-igual-2')
    assert.equal(productId(next.products[0],next.products),productId(before.products[1],before.products))
    const counts=validateProducts(next.products,next.history,before.products)
    assert.equal(counts.total,2);assert.equal(counts.entregaRapida,0)
})

test('código repetido que se torna único não muda identidade já fixada',()=>{
    const legacy=[product('Vestido Um','um.jpg','001'),product('Vestido Dois','dois.jpg','001')]
    const fixed=stabilizeProductIdentities(legacy),remaining=[fixed[1]]
    assert.equal(productId(remaining[0],remaining),productId(legacy[1],legacy))
})

test('retirada pública exige registro histórico restaurável',()=>{
    const input=state()
    assert.throws(()=>validateProducts(input.products.slice(1),input.history,input.products),/ativos|arquivamento/u)
    const next=archive(input);delete next.history.products[0].snapshot
    assert.throws(()=>validateProducts(next.products,next.history,input.products),/restauração/u)
})

test('snapshot arquivado preserva dados, imagem, identidade e deep link',()=>{
    const before=state(),next=archive(before)
    assert.equal(validateProducts(next.products,next.history,before.products).total,2)
    next.history.products[0].snapshot.precoRegular=999
    assert.throws(()=>validateProducts(next.products,next.history,before.products),/Dado antigo alterado/u)
})

test('restauração recupera ID, slug e Entrega rápida do cadastro anterior',()=>{
    const before=state(),archived=archive(before),restored=structuredClone(archived)
    const record=restored.history.products[0]
    restored.products.unshift(structuredClone(record.snapshot))
    record.archivedAt=null;record.restoredAt='2026-12-04T12:00:00.000Z'
    const counts=validateProducts(restored.products,restored.history,archived.products)
    assert.equal(counts.total,3);assert.equal(counts.entregaRapida,1)
    assert.equal(productId(restored.products[0],restored.products),productId(before.products[0],before.products))
    assert.equal(productSlug(restored.products[0],restored.products),'vestido-igual')
})

test('novo homônimo não pode tomar o slug reservado de um arquivado',()=>{
    const before=state(),next=archive(before)
    assert.equal(allocateProductSlug(product('Vestido Igual','novo.jpg'),next.products,next.history),'vestido-igual-3')
    next.products[0].slug='vestido-igual'
    assert.throws(()=>validateProducts(next.products,next.history,before.products),/reutilizado/u)
})

test('writer permite retirada explícita e só publica tombstone compacto',()=>{
    const before=state(),next=archive(before),input=source(before.products)
    const tombstones=[{id:before.products[0].identityKey,slug:before.products[0].slug}]
    const output=writeProducts(input,next.products,{archivedProducts:tombstones})
    assert.deepEqual(readProducts(output),next.products)
    assert.deepEqual(readSite(output).archivedProducts,tombstones)
    assertRuntimeUnchanged(input,output)
    assert.ok(output.includes('function codigoIntacto() { return true }'))
    assert.ok(!readProducts(output).some(p=>p.identityKey===tombstones[0].id))
})

test('writer rejeita exclusão implícita, tombstone ausente e snapshot público',()=>{
    const before=state(),next=archive(before),input=source(before.products)
    assert.throws(()=>writeProducts(input,next.products),/Remoção/u)
    assert.throws(()=>writeProducts(input,next.products,{archivedProducts:[]}),/tombstone/u)
    assert.throws(()=>writeProducts(input,next.products,{archivedProducts:[{id:before.products[0].identityKey,slug:before.products[0].slug,precoRegular:190}]}))
})

test('writer de adição continua preservando formatação e comentários antigos',()=>{
    const before=state(),input=source(before.products).replace('let produtos = [','let produtos = [\n// comentário mantido')
    const output=writeProducts(input,[...before.products,{...product('Vestido Novo','novo.jpg'),identityKey:'variante:novo',slug:'vestido-novo'}])
    assert.ok(output.includes('// comentário mantido'));assertRuntimeUnchanged(input,output)
})

test('migração de campos de identidade reescreve somente os dados do array',()=>{
    const legacy=[product('Vestido Igual','a.jpg'),product('Vestido Igual','b.jpg')]
    const input=source(legacy),fixed=stabilizeProductIdentities(legacy)
    const output=writeProducts(input,fixed)
    assert.deepEqual(readProducts(output),fixed)
    assertRuntimeUnchanged(input,output)
})

test('proteção do runtime permite só os dois arrays de dados',()=>{
    const before=state(),input=source(before.products)
    assert.throws(()=>assertRuntimeUnchanged(input,input.replace('return true','return false')),/Código da loja/u)
    assert.throws(()=>assertRuntimeUnchanged(input,input.replace('5511927322981','5511000000000')),/Código da loja/u)
})

const browserSource=fs.readFileSync(new URL('../script.js',import.meta.url),'utf8')
const ast=parse(browserSource,{ecmaVersion:'latest',sourceType:'script'})
const functions=new Map(ast.body.filter(node=>node.type==='FunctionDeclaration').map(node=>[node.id.name,browserSource.slice(node.start,node.end)]))
const browserFunction=(name,context)=>vm.runInNewContext('('+functions.get(name)+')',context)
const plain=value=>JSON.parse(JSON.stringify(value))

test('identidade e slug explícitos são iguais no modelo e no código do navegador',()=>{
    const product={...state().products[0],identityKey:'variante:confirmada',slug:'vestido-confirmado'}
    const context={contagemCodigos:new Map(),produtos:[product],normalizarTexto:text=>text.toLowerCase()}
    assert.equal(browserFunction('identificarProduto',context)(product),productId(product,[product]))
    assert.equal(browserFunction('slugProduto',context)(product),productSlug(product,[product]))
})

test('favoritos e recentes de IDs arquivados são ignorados sem exceção',()=>{
    const active=state().products[1],id=active.identityKey
    const context={produtosPorId:new Map([[id,active]]),limiteRecentes:8,resolverProdutoId:id=>id}
    assert.deepEqual([...browserFunction('validarFavoritos',context)(['arquivado',id])],[id])
    assert.deepEqual(plain(browserFunction('validarRecentes',context)(['arquivado',id,'arquivado'])),[id])
})

test('sacola ignora produto arquivado e mantém apenas item público válido',()=>{
    const active=state().products[1],id=active.identityKey
    const context={produtosPorId:new Map([[id,active]]),consolidadosPorId:new Map(),resolverProdutoId:id=>id,
        variacoesDoProduto:()=>[],produtoDaVariacao:p=>p,dadosDaCor:()=>({}),tamanhoValido:(p,size)=>p.tamanhos.includes(size)}
    const result=browserFunction('validarSacola',context)([{id:'arquivado',tamanho:'P',quantidade:1},{id,tamanho:'P',quantidade:2}])
    assert.deepEqual(plain(result),[{id,tamanho:'P',quantidade:2}])
})

test('mensagem coletiva bloqueia qualquer item que já não existe no conjunto público',()=>{
    const create=browserFunction('criarMensagemSacola',{resumirSacola:()=>({indisponiveis:1})})
    assert.equal(create([{id:'arquivado',tamanho:'P',quantidade:1}]),'')
})

function archivedDialog(){
    const nodes=new Map()
    for(const selector of ['#titulo-detalhe','#status-detalhe','#conteudo-detalhe','#produtos-relacionados','#relacionados','#fechar-detalhe']) nodes.set(selector,{textContent:'',hidden:false,children:[],replaceChildren(...children){this.children=children},focus(){this.focused=true}})
    const context={produtosArquivados:[{id:'identidade-antiga',slug:'vestido-antigo'}],botaoAbrirCatalogo:{},focoDetalhe:null,
        document:{querySelector:selector=>nodes.get(selector),createElement:tag=>({tagName:tag.toUpperCase(),listeners:{},addEventListener(type,fn){this.listeners[type]=fn}})},
        dialogoDetalhe:{open:false,showModal(){this.open=true},close(){this.open=false}},location:{href:'https://loja.example/?produto=vestido-antigo'},
        history:{replaceState(_state,_title,url){context.replacedURL=String(url)}},URL,mostrarTodos(){context.catalogOpened=true},campoBusca:{focus(){context.searchFocused=true}}}
    return {context,nodes,show:browserFunction('mostrarProdutoArquivado',context)}
}

test('deep link arquivado mostra aviso seguro e nenhum controle de compra',()=>{
    const {context,nodes,show}=archivedDialog()
    assert.equal(show('vestido-antigo'),true)
    assert.equal(context.dialogoDetalhe.open,true)
    assert.equal(nodes.get('#titulo-detalhe').textContent,'Produto fora do catálogo')
    const children=nodes.get('#conteudo-detalhe').children
    assert.equal(children.length,2);assert.equal(children[0].textContent,'Este produto não está mais disponível no catálogo.')
    assert.equal(children[1].textContent,'Voltar ao catálogo')
    assert.equal(nodes.get('#relacionados').hidden,true)
    assert.ok(!children.some(child=>child.href||child.dataset?.acao==='adicionar'))
})

test('retorno do aviso remove o slug arquivado e abre catálogo navegável',()=>{
    const {context,nodes,show}=archivedDialog()
    show('vestido-antigo');nodes.get('#conteudo-detalhe').children[1].listeners.click()
    assert.equal(context.dialogoDetalhe.open,false)
    assert.equal(context.catalogOpened,true);assert.equal(context.searchFocused,true)
    assert.equal(context.replacedURL,'https://loja.example/#catalogo')
})

test('deep link desconhecido não abre um produto ou cria ação de compra',()=>{
    const {context,show}=archivedDialog()
    assert.equal(show('nao-cadastrado'),false)
    assert.equal(context.dialogoDetalhe.open,false)
})
