import test from 'node:test'
import assert from 'node:assert/strict'
import {parseCatalogo} from '../scripts/catalogo/fonte.mjs'
import {reconcileCatalog} from '../scripts/catalogo/reconciliacao.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {SOURCE_URL,digest,regularPrice} from '../scripts/catalogo/model.mjs'

const html=lines=>'<!doctype html><html><body><section><div><img src="https://lh3.googleusercontent.com/teste-parser"><div id="modulo" class="tyJCtd">'+lines.map(line=>'<p>'+line+'</p>').join('')+'</div></div></section></body></html>'
const parse=lines=>parseCatalogo(html(lines))
const proof=id=>({id,startedAt:'2026-12-07T16:00:00Z',completedAt:'2026-12-07T16:01:00Z',httpChromeConsistent:true,complete:true,imagesComplete:true})
function safety(parsed){
    const first=structuredClone(parsed)
    first.items.forEach(item=>item.imageSha256=digest(item.sourceKey))
    const products=first.items.map((item,n)=>({identityKey:'teste:'+n,nome:item.nome,categoria:item.categoria,codigoFornecedor:null,precoRegular:regularPrice(item.supplierPriceCents),tamanhos:item.tamanhos,imagem:'assets/imagens/produtos/teste-'+n+'.jpg'}))
    const history={source:{url:SOURCE_URL,validation:{recognizedProducts:products.length,productsWithoutImages:0,structuralFormat:first.stats.structuralFormat},frontier:createAnchor(products.map((p,n)=>({...p,productId:p.identityKey,imageSha256:first.items[n].imageSha256,sourceKeys:[first.items[n].sourceKey]})),{batchId:'teste'})},baseline:{maxObservedImportSize:20},products:products.map((p,n)=>({id:p.identityKey,nome:p.nome,evidence:{imageSha256:first.items[n].imageSha256,sourceKeys:[first.items[n].sourceKey],imageUrls:[]}})),batches:[{id:'teste',legacy:false,productIds:products.map(p=>p.identityKey)}]}
    return reconcileCatalog({products,history,first,second:structuredClone(first),firstRead:proof('a'),secondRead:proof('b'),now:new Date('2026-12-07T17:00:00Z')}).safety
}

test('Dayane: valor deslocado só é associado ao marcador vazio da grade seguinte',()=>{
    const parsed=parse(['Vestido Dayane 209,90','(P,M,G,GG,EXG) R$','Com detalhes em renda','Com zíper','Tecido crepe pele de pêssego'])
    const item=parsed.items[0]
    assert.equal(item.nome,'Vestido Dayane')
    assert.equal(item.supplierPriceCents,20990)
    assert.deepEqual(item.tamanhos,['P','M','G','GG','EXG'])
    assert.deepEqual(item.reviewReasons,[])
    assert.deepEqual(parsed.errors,[])
    assert.deepEqual(safety(parsed).reasons,[])
})

test('Soraya/Telma: R$: e descrições no título não misturam os dados das duas peças',()=>{
    const parsed=parse(['Blusa Soraya Manga curta','Tecido sedinha estampada','Disponível no 48|50|52|54','R$: 84,90','*','Saia Telma Plus Sem zíper','tecido Malha Montaria','Disponível no 48|50|52|54','R$: 81,90'])
    assert.deepEqual(parsed.items.map(p=>p.nome),['Blusa Soraya','Saia Telma Plus'])
    assert.deepEqual(parsed.items.map(p=>p.sourceTitle),['Blusa Soraya Manga curta','Saia Telma Plus Sem zíper'])
    assert.ok(parsed.items.every(p=>!/R\s*\$|\d+,\d{2}/iu.test(p.sourceTitle)))
    assert.deepEqual(parsed.items.map(p=>p.supplierPriceCents),[8490,8190])
    assert.deepEqual(parsed.items.map(p=>p.tamanhos),[['48','50','52','54'],['48','50','52','54']])
    assert.ok(parsed.items[0].descricao.includes('Manga curta'))
    assert.ok(!parsed.items[0].descricao.includes('Montaria'))
    assert.ok(parsed.items[1].descricao.includes('Sem zíper'))
    assert.ok(!parsed.items[1].descricao.includes('sedinha'))
    assert.ok(parsed.items.every(p=>p.sharedImage&&p.reviewReasons.length===0))
    assert.deepEqual(parsed.errors,[])
    assert.deepEqual(safety(parsed).reasons,[])
})

test('BLusa Laisa explícita é reconhecida; usa Laisa continua defeito sem inventar prefixo',()=>{
    const valid=parse(['BLusa Laisa','(P, M, EXG) R$89,90','blusa com laços','Com 1 botão funcional atrás'])
    assert.equal(valid.items[0].nome,'BLusa Laisa')
    assert.deepEqual(valid.items[0].reviewReasons,[])
    assert.deepEqual(valid.errors,[])
    const defective=parse(['usa Laisa','(P, M, EXG) R$89,90'])
    assert.equal(defective.items.length,0)
    assert.ok(defective.errors.some(e=>e.code==='PARSE_UNRECOGNIZED_PRODUCT_TITLE'))
    assert.ok(defective.errors.some(e=>e.code==='PARSE_ORPHAN_PRICE_LINE'))
})

test('títulos e preços normais mantêm nomes, descrições e valores',()=>{
    for(const type of ['Vestido','Blusa','Saia','Conjunto','Camisa','Blazer']){
        const parsed=parse([type+' Aurora','(PP, P, M) R$ 100,01','Com botão'])
        assert.equal(parsed.items[0].nome,type+' Aurora')
        assert.equal(parsed.items[0].supplierPriceCents,10001)
        assert.equal(parsed.items[0].descricao,'Com botão')
        assert.deepEqual(parsed.items[0].reviewReasons,[])
    }
})

test('sem o par determinístico de grade e moeda o bloqueio de identidade continua',()=>{
    for(const lines of [
        ['Vestido Aurora 100,00','(P, M)','Com zíper'],
        ['Vestido Aurora 100,00 120,00','(P, M) R$'],
        ['Blusa Aurora Tecido desconhecido','(P, M) R$ 89,90']
    ]){
        const parsed=parse(lines)
        assert.ok(parsed.items[0].reviewReasons.some(r=>/NAME/.test(r)))
        assert.ok(safety(parsed).reasons.includes('identidade-critica-ambigua-na-fonte'))
    }
})

test('valor conflitante não é resolvido por conveniência nem por nome conhecido',()=>{
    const parsed=parse(['Vestido Dayane 209,90','(P,M) R$','R$ 199,90'])
    assert.ok(parsed.items[0].reviewReasons.includes('FIELD_AMBIGUOUS_NAME_PRICE'))
    assert.ok(safety(parsed).reasons.includes('identidade-critica-ambigua-na-fonte'))
})
