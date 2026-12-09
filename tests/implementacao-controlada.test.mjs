import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import vm from 'node:vm'
import {parse} from 'acorn'
import {readSite,validateProducts,noveltyIds,latestBatches,productId} from '../scripts/catalogo/model.mjs'
import {validateProductVariations} from '../scripts/catalogo/variacoes.mjs'
import {knownProduct} from '../scripts/catalogo/atualizador.mjs'

const source=await fs.readFile(new URL('../script.js',import.meta.url),'utf8')
const site=readSite(source),history=JSON.parse(await fs.readFile(new URL('../data/catalog-history.json',import.meta.url),'utf8'))
const functions=parse(source,{ecmaVersion:'latest'}).body.filter(n=>n.type==='FunctionDeclaration').map(n=>source.slice(n.start,n.end)).join('\n')
function runtime(){
    const c=vm.createContext({produtos:site.products,produtosPorId:new Map(site.products.map(p=>[p.identityKey,p])),consolidadosPorId:new Map(),contagemCodigos:new Map(),campanhaBlackFriday:{ativa:false,desconto:15},sacola:[],limiteRecentes:8,URL,location:{href:'https://evelinboutiquedelivery.com.br/'}})
    vm.runInContext(functions,c)
    return c
}
const find=slug=>site.products.find(p=>p.slug===slug)

test('Débora mantém código e Entrega rápida somente na apresentação autorizada',()=>{
    const p=find('vestido-debora'),c=runtime()
    assert.equal(p.codigoFornecedor,null)
    assert.equal(p.entregaRapida,true)
    const rosa=c.produtoDaVariacao(p,p.variacoes[0].id)
    const nova=c.produtoDaVariacao(p,p.variacoes.find(v=>v.codigoFornecedor==='01428').id)
    assert.equal(rosa.codigoFornecedor,null);assert.equal(c.temEntregaRapida(rosa),true)
    assert.equal(nova.codigoFornecedor,'01428');assert.equal(c.temEntregaRapida(nova),false)
    assert.match(nova.descricao,/elastano/iu);assert.ok(!/elastano/iu.test(rosa.descricao))
    const saved=c.validarSacola([rosa,nova].map(v=>({id:p.identityKey,variacaoId:v.variacaoId,tamanho:v.tamanhos[0],quantidade:2})))
    assert.equal(saved.length,2)
    assert.equal(c.temEntregaRapida(c.produtoDoItem(saved[1])),false)
})

test('Luiza mantém composição, modelagem e grade próprias por versão técnica',()=>{
    const p=find('blusa-luiza'),c=runtime()
    const premium=p.variacoes.filter(v=>v.subgrupoTecnico==='Malha Premium')
    const visco=p.variacoes.filter(v=>v.subgrupoTecnico==='Malha Viscolycra / modelagem Haglan')
    assert.equal(premium.length,2);assert.ok(visco.length>=2)
    for(const v of premium){const shown=c.produtoDaVariacao(p,v.id);assert.match(shown.descricao,/Malha Premium/iu);assert.ok(!/Haglan|Viscolycra/iu.test(shown.descricao))}
    for(const v of visco){const shown=c.produtoDaVariacao(p,v.id);assert.match(shown.descricao,/Viscolycra/iu);assert.match(shown.descricao,/Haglan/iu)}
    assert.equal(p.variacoes[0].tamanhos,null,'Grade ambígua da opção principal não é completada pelo cadastro legado.')
    assert.ok(p.variacoes.every(v=>v.codigoFornecedor==='01420'&&v.entregaRapida===false))
})

test('Melissa, Lúcia, Kátia e Marê têm opções próprias sem inventar denominações de cor',()=>{
    for(const slug of ['saia-melissa','saia-lucia','blusa-katia','saia-mare']){
        const p=find(slug)
        assert.ok(p.variacoes.length>=2)
        assert.ok(p.variacoes.every(v=>/^Variação \d+/.test(v.nome)))
        validateProductVariations(p)
    }
    assert.deepEqual(find('saia-melissa').variacoes[0].tamanhos,['PP','P','M'])
    assert.deepEqual(find('saia-melissa').variacoes[1].tamanhos,['PP','P','M','G'])
})

test('Marly e Karol não ganham código legado ou equivalência técnica por transitividade',()=>{
    const marly=find('camisa-marly'),karol=find('saia-karol-plus')
    assert.equal(marly.codigoFornecedor,null)
    assert.ok(marly.variacoes.every(v=>v.codigoFornecedor===null))
    const relation=history.reviewedFamilyRelations.find(r=>r.id==='H-010-427')
    assert.equal(relation.technicalEquivalence,'EVIDENCIA_INSUFICIENTE')
    assert.equal(relation.notAddedAsOption,true)
    assert.ok(!karol.variacoes.some(v=>v.sourceIdentity==='ocorrencia:'+relation.sourceKey))
})

test('aprovar foto 420 não autoriza outra foto 423 do mesmo código por atalho de hash ou URL',()=>{
    const product={nome:'Camisa Marly',categoria:'Camisas',codigoFornecedor:null,identityKey:'teste:marly'}
    const first={nome:product.nome,categoria:product.categoria,codigoFornecedor:'01398',sourceKey:'foto-420',imageSha256:'a'.repeat(64),imageUrl:'https://lh3.googleusercontent.com/foto-420'}
    const second={...first,sourceKey:'foto-423',imageSha256:'b'.repeat(64),imageUrl:'https://lh3.googleusercontent.com/foto-423'}
    for(const imageUrls of [[],[first.imageUrl]]){
        const h={products:[{id:product.identityKey,evidence:{imageUrls,imageSha256:first.imageSha256,sourceImageFingerprints:[]}}]}
        assert.equal(knownProduct([first],[product],h),product)
        assert.ok(knownProduct([first,second],[product],h).review)
    }
})

test('Melania é um produto com duas apresentações; Jéssica pendente não virou produto novo',()=>{
    const audit=history.controlledImplementations.find(r=>r.id==='implementacao-controlada-2026-12-07')
    assert.equal(audit.added.length,11)
    const products=audit.added.map(id=>site.products.find(p=>p.identityKey===id)||history.products.find(r=>r.id===id)?.snapshot)
    const melania=products.filter(p=>p.nome==='Vestido Melania')
    assert.equal(melania.length,1);assert.equal(melania[0].variacoes.length,2)
    assert.ok(!products.some(p=>p.nome==='Saia Jéssica'))
    assert.ok(history.source.deferredOccurrences.some(o=>o.nome==='Saia Jéssica'&&o.relatedGroup==='H-035'))
    assert.ok(products.every(p=>p.entregaRapida===false&&p.blackFriday===false))
})

test('dois produtos podem reutilizar foto autorizada sem misturar identidade ou alt',()=>{
    const blouse=find('blusa-rebeca'),skirt=find('saia-amelia')
    assert.equal(blouse.imagem,skirt.imagem)
    assert.notEqual(blouse.identityKey,skirt.identityKey)
    assert.equal(blouse.imagemCompartilhada,true);assert.equal(skirt.imagemCompartilhada,true)
    validateProducts(site.products,history)
    const altered=structuredClone(site.products)
    delete altered.find(p=>p.identityKey===blouse.identityKey).imagemCompartilhada
    assert.throws(()=>validateProducts(altered,history),/imagem reutilizado sem confirmação/)
    const withoutEvidence=structuredClone(history)
    withoutEvidence.products.find(r=>r.id===blouse.identityKey).evidence.occurrences=[]
    assert.throws(()=>validateProducts(site.products,withoutEvidence),/sem vínculo próprio/)
})

test('preservação expressa de novidades expira no próximo lote sem alterar a regra padrão',()=>{
    const current=noveltyIds(history),retention=history.noveltyRetention
    if(history.batches.at(-1).id===retention.throughBatchId){
        for(const id of retention.batchIds.flatMap(id=>history.batches.find(b=>b.id===id).productIds))assert.ok(current.has(id))
    }
    const next=structuredClone(history)
    next.batches.push({id:'teste-proximo-lote',legacy:false,productIds:['teste:nova-identidade']})
    assert.deepEqual(noveltyIds(next),new Set(latestBatches(next).flatMap(b=>b.productIds)))
    assert.ok(!noveltyIds(next).has('identidade-inventada'))
})

test('dados públicos não contêm custo e opções não herdam entrega por inferência',()=>{
    assert.ok(!/"(?:precoBase|supplierPriceCents|precoFornecedor|custo)"/i.test(JSON.stringify(site.products)))
    const ids=site.products.filter(p=>p.entregaRapida).map(p=>productId(p,site.products)).sort()
    assert.deepEqual(ids,[...history.baseline.fastDeliveryIds].sort())
    assert.ok(site.products.every(p=>p.blackFriday===false&&p.precoBlackFriday===null))
    assert.throws(()=>validateProductVariations({...find('blusa-luiza'),variacoes:[{...find('blusa-luiza').variacoes[0],entregaRapida:'sim'}]}),/Entrega rápida/)
})
