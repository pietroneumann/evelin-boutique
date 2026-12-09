import assert from 'node:assert/strict'

const imagePath=value=>typeof value==='string'&&/^assets\/imagens\/produtos\/[a-z0-9][a-z0-9.-]*\.(?:png|jpe?g|webp)$/u.test(value)

export function validateProductVariations(product){
    if(product.variacoes===undefined) return true
    assert.ok(Array.isArray(product.variacoes)&&product.variacoes.length>0,'Variações inválidas.')
    assert.equal(new Set(product.variacoes.map(v=>v.id)).size,product.variacoes.length,'ID de variação duplicado.')
    for(const variation of product.variacoes){
        assert.ok(variation&&typeof variation==='object'&&!Array.isArray(variation))
        assert.ok(typeof variation.id==='string'&&/^[a-z0-9][a-z0-9-]*$/u.test(variation.id),'ID de variação inválido.')
        assert.ok(typeof variation.nome==='string'&&variation.nome.trim()&&variation.nome.length<80,'Nome de variação inválido.')
        assert.ok(variation.imagem===null||imagePath(variation.imagem),'Imagem de variação inválida.')
        assert.ok(variation.tamanhos===null||Array.isArray(variation.tamanhos)&&variation.tamanhos.length>0&&variation.tamanhos.every(v=>typeof v==='string'&&v.trim())&&new Set(variation.tamanhos).size===variation.tamanhos.length,'Grade de variação inválida.')
        assert.ok(variation.codigoFornecedor===null||typeof variation.codigoFornecedor==='string'&&variation.codigoFornecedor.trim(),'Código de variação inválido.')
        assert.ok(variation.precoRegular===null||Number.isFinite(variation.precoRegular)&&variation.precoRegular>0,'Preço público da variação inválido.')
        assert.ok(typeof variation.sourceIdentity==='string'&&variation.sourceIdentity.trim(),'Variação sem ocorrência confirmada.')
        if(Object.hasOwn(variation,'entregaRapida')) assert.equal(typeof variation.entregaRapida,'boolean','Entrega rápida da opção inválida.')
        if(Object.hasOwn(variation,'descricao')) assert.ok(variation.descricao===null||typeof variation.descricao==='string'&&variation.descricao.trim(),'Descrição da opção inválida.')
        if(Object.hasOwn(variation,'subgrupoTecnico')) assert.ok(typeof variation.subgrupoTecnico==='string'&&variation.subgrupoTecnico.trim(),'Subgrupo técnico inválido.')
        assert.ok(!/precoBase|supplierPrice|C:[\\/]Users/iu.test(JSON.stringify(variation)),'Dado interno na variação.')
    }
    return true
}
