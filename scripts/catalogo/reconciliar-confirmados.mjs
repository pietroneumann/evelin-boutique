import assert from 'node:assert/strict'
import {normalize, productId, readSite} from './model.mjs'

// Só atualiza o alvo que já possui vínculo explícito de ocorrência E imagem.
export function updateConfirmedSizes(products, history, occurrence) {
    assert.ok(occurrence.sourceKey && /^[a-f0-9]{64}$/u.test(occurrence.imageSha256 || ''))
    assert.ok(Array.isArray(occurrence.tamanhos) && occurrence.tamanhos.length && occurrence.tamanhos.every(s => typeof s === 'string' && s.trim()))
    const owners = history.products.filter(r => !r.archivedAt && !r.consolidatedInto && r.evidence?.occurrences?.some(o =>
        o.sourceKey === occurrence.sourceKey && o.imageSha256 === occurrence.imageSha256 && ['primary','color','additional'].includes(o.role)))
    assert.equal(owners.length, 1, 'Ocorrência sem dono inequívoco.')
    const index = products.findIndex(p => productId(p, products) === owners[0].id)
    assert.ok(index >= 0)
    const original = products[index], binding = owners[0].evidence.occurrences.find(o => o.sourceKey === occurrence.sourceKey && o.imageSha256 === occurrence.imageSha256)
    assert.equal(original.categoria, occurrence.categoria)
    if(original.codigoFornecedor && occurrence.codigoFornecedor) assert.equal(original.codigoFornecedor, occurrence.codigoFornecedor)
    const result = structuredClone(products), product = result[index]
    const option = product.variacoes?.find(v => v.sourceIdentity === 'ocorrencia:' + occurrence.sourceKey)
    if(!option && binding.role !== 'primary') return {products:result, applied:false, reason:'foto-adicional-sem-opcao-propria', productId:owners[0].id}
    assert.ok(!product.variacoes || option, 'Opção correspondente não identificada.')
    const target = option || product, before = structuredClone(target.tamanhos)
    target.tamanhos = [...occurrence.tamanhos]
    if(option?.imagem === product.imagem) product.tamanhos = [...occurrence.tamanhos]
    return {products:result, applied:true, productId:owners[0].id, optionId:option?.id || null, before, after:target.tamanhos, sourceKey:occurrence.sourceKey, imageSha256:occurrence.imageSha256}
}

// Reversão de inclusão pendente: nunca autoriza arquivar uma identidade publicada.
export function withdrawUnpublishedCandidate(source, {id, history, publishedProducts, snapshot, explicitlyAuthorized}) {
    assert.equal(explicitlyAuthorized, true, 'Retirada requer autorização explícita.')
    assert.ok(Array.isArray(publishedProducts), 'Snapshot publicado obrigatório.')
    assert.equal(snapshot?.stable, true, 'Fonte precisa estar estável.')
    assert.equal(snapshot?.httpChromeAgreement, true)
    const site = readSite(source), p = site.products.find(p => productId(p, site.products) === id)
    assert.ok(p && !p.novidade && !p.entregaRapida, 'Candidato ausente ou protegido.')
    assert.ok(!publishedProducts.some(old => productId(old, publishedProducts) === id || old.slug === p.slug || normalize(old.nome) === normalize(p.nome)), 'Identidade já publicada; retirada pendente proibida.')
    const record = history.products.find(r => r.id === id)
    assert.ok(record && !record.archivedAt && !record.consolidatedInto)
    const bindings = record.evidence?.occurrences || []
    assert.ok(bindings.length && bindings.every(o => o.sourceKey && o.imageSha256))
    assert.ok(!snapshot.items.some(o => normalize(o.nome) === normalize(p.nome) || bindings.some(b => b.sourceKey === o.sourceKey || b.imageSha256 === o.imageSha256)), 'Candidato ainda representado na fonte.')
    assert.ok(bindings.every(b => !snapshot.imageHashes.includes(b.imageSha256)), 'Imagem do candidato ainda presente.')
    assert.ok(!site.archivedProducts.some(r => r.id === id) && !site.consolidatedProducts.some(r => r.id === id))
    const index = site.products.indexOf(p), node = site.array.elements[index]
    const nextNode = site.array.elements[index + 1]
    const start = nextNode ? node.start : (index ? site.array.elements[index - 1].end : node.start)
    const end = nextNode ? nextNode.start : node.end
    const output = source.slice(0,start) + source.slice(end)
    assert.deepEqual(readSite(output).products, site.products.filter(other => other !== p))
    assert.deepEqual(readSite(output).archivedProducts, site.archivedProducts)
    return {source:output, product:p, classification:'CANDIDATO_NOVO_RETIRADO_ANTES_DA_PRIMEIRA_PUBLICACAO', automaticArchive:false}
}
