import {parse} from 'acorn'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {existsSync} from 'node:fs'
import path from 'node:path'
import {validateProductVariations} from './variacoes.mjs'

export const SOURCE_URL = 'https://sites.google.com/view/mariaamorecatalogo/cat%C3%A1logo'
export const CATEGORIES = ['Vestidos', 'Blusas', 'Saias', 'Conjuntos', 'Camisas', 'Blazers', 'Outros']
export const normalize = text => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
export const digest = text => createHash('sha256').update(text).digest('hex')

export const storefrontPath = 'data/storefront.json'
export const catalogFile = root => existsSync(path.join(root,storefrontPath)) ? storefrontPath : 'script.js'
export const isStructuredCatalog = source => source.trimStart().startsWith('{')
export const writeStorefront = ({products,archivedProducts,consolidatedProducts}) =>
    JSON.stringify({products,archivedProducts,consolidatedProducts},null,2)+'\n'

export function catalogDeclarations({products,archivedProducts,consolidatedProducts}) {
    return 'let produtos = '+JSON.stringify(products)+'\nconst produtosArquivados = '+JSON.stringify(archivedProducts)
        +'\nconst produtosConsolidados = '+JSON.stringify(consolidatedProducts)+'\n'
}

function literal(node) {
    if(node.type === 'Literal') return node.value
    if(node.type === 'UnaryExpression' && node.operator === '-' && node.argument.type === 'Literal') return -node.argument.value
    if(node.type === 'ArrayExpression') return node.elements.map(literal)
    assert.equal(node.type, 'ObjectExpression', 'Dados devem conter apenas literais.')
    return Object.fromEntries(node.properties.map(p => {
        assert.equal(p.type, 'Property'); assert.ok(!p.computed && p.kind === 'init')
        return [p.key.name ?? p.key.value, literal(p.value)]
    }))
}

export function readSite(source) {
    if(isStructuredCatalog(source)){
        const data=JSON.parse(source)
        assert.deepEqual(Object.keys(data).sort(),['archivedProducts','consolidatedProducts','products'])
        assert(Object.values(data).every(Array.isArray),'Os três índices do catálogo devem ser arrays.')
        return {...readSite(catalogDeclarations(data)),structured:true}
    }
    const ast = parse(source, {ecmaVersion: 'latest', sourceType: 'script'})
    const declarations = ast.body.flatMap(n => n.type === 'VariableDeclaration' ? n.declarations : [])
    const declaration = declarations.find(d => d.id.name === 'produtos')
    const archived = declarations.find(d => d.id.name === 'produtosArquivados')
    const consolidated = declarations.find(d => d.id.name === 'produtosConsolidados')
    assert.equal(declaration?.init.type, 'ArrayExpression', 'Array produtos não encontrado.')
    if(archived) assert.equal(archived.init?.type, 'ArrayExpression', 'Índice de arquivados deve ser literal.')
    if(consolidated) assert.equal(consolidated.init?.type,'ArrayExpression','Índice de consolidações deve ser literal.')
    return {products: literal(declaration.init), array: declaration.init, archivedProducts:archived ? literal(archived.init) : [], archiveArray:archived?.init || null,
        consolidatedProducts:consolidated?literal(consolidated.init):[],consolidationArray:consolidated?.init||null,source}
}
export const readProducts = source => readSite(source).products

export function productId(p, all) {
    if(typeof p.identityKey === 'string' && p.identityKey.trim()) return p.identityKey
    return p.codigoFornecedor && all.filter(other => other.codigoFornecedor === p.codigoFornecedor).length === 1
        ? 'codigo:' + p.codigoFornecedor
        : 'produto:' + JSON.stringify([p.categoria, p.nome, p.imagem])
}

export function productSlug(p, all) {
    if(typeof p.slug === 'string' && p.slug.trim()) return p.slug
    const base = normalize(p.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const matches = all.filter(other => normalize(other.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === base)
    const index = matches.indexOf(p)
    return index > 0 ? base + '-' + (index + 1) : base
}

export function stabilizeProductIdentities(products) {
    return products.map(p=>({...p,identityKey:productId(p,products),slug:productSlug(p,products)}))
}

export function allocateProductSlug(product, products, history) {
    const base=normalize(product.nome).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
    assert.ok(base,'Nome não permite criar um deep link.')
    const reserved=new Set([...products.map(p=>productSlug(p,products)), ...(history?.products || []).map(record=>record.publicSlug || record.snapshot?.slug).filter(Boolean)])
    let slug=base, suffix=2
    while(reserved.has(slug)) slug=base+'-'+suffix++
    return slug
}

// Preserva todo o JavaScript e a formatação dos objetos antigos. Somente valores alterados são substituídos.
export function writeProducts(source, next, options = {}) {
    const site = readSite(source), edits = []
    if(site.structured){
        const virtual=writeProducts(site.source,next,options)
        return virtual===site.source ? source : writeStorefront(readSite(virtual))
    }
    const manageArchives = Object.hasOwn(options, 'archivedProducts')
    assert.ok(next.length >= site.products.length || manageArchives, 'Remoção exige índice explícito de arquivados.')
    if(manageArchives){
        assert.ok(site.archiveArray, 'Declaração produtosArquivados ausente; migração explícita necessária.')
        const archived = options.archivedProducts
        assert.ok(Array.isArray(archived), 'Índice de arquivados inválido.')
        const ids = new Set(next.map(p => productId(p,next))), slugs = new Set(next.map(p => productSlug(p,next)))
        for(const item of archived){
            assert.deepEqual(Object.keys(item).sort(), ['id','slug'])
            assert.ok(typeof item.id === 'string' && item.id.trim() && typeof item.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(item.slug))
            assert.ok(!ids.has(item.id) && !slugs.has(item.slug), 'Produto público também foi marcado como arquivado.')
        }
        assert.equal(new Set(archived.map(p=>p.id)).size, archived.length)
        assert.equal(new Set(archived.map(p=>p.slug)).size, archived.length)
        const missing = site.products.filter(p=>!ids.has(productId(p,site.products)))
        const consolidated=options.consolidatedProducts||site.consolidatedProducts
        for(const p of missing) assert.ok([...archived,...consolidated].some(item=>item.id===productId(p,site.products)&&item.slug===productSlug(p,site.products)), 'Produto removido sem tombstone de ID/deep link.')
        if(JSON.stringify(archived)!==JSON.stringify(site.archivedProducts)) edits.push({start:site.archiveArray.start,end:site.archiveArray.end,text:JSON.stringify(archived,null,4)})
    }
    if(Object.hasOwn(options,'consolidatedProducts')){
        assert.ok(site.consolidationArray,'Índice de consolidações exige migração explícita.')
        const aliases=options.consolidatedProducts
        const ids=new Set(next.map(p=>productId(p,next)))
        assert.equal(new Set(aliases.map(a=>a.id)).size,aliases.length)
        assert.equal(new Set(aliases.map(a=>a.slug)).size,aliases.length)
        for(const alias of aliases){
            const target=next.find(p=>productId(p,next)===alias.produtoId)
            assert.ok(!ids.has(alias.id)&&target&&target.variacoes?.some(v=>v.id===alias.variacaoId),'Consolidação sem produto/cor de destino.')
        }
        if(JSON.stringify(aliases)!==JSON.stringify(site.consolidatedProducts))edits.push({start:site.consolidationArray.start,end:site.consolidationArray.end,text:JSON.stringify(aliases,null,4)})
    }
    const rebuild = !site.products.length || site.products.some((p,index)=>!next[index] || productId(p,site.products)!==productId(next[index],next))
    assert.ok(!rebuild || manageArchives || !site.products.length, 'Reordenação exige estado explícito do histórico.')
    if(rebuild) edits.push({start:site.array.start,end:site.array.end,text:JSON.stringify(next,null,4)})
    for(let index = 0; !rebuild && index < site.products.length; index++){
        const node = site.array.elements[index], before = site.products[index], after = next[index]
        for(const key of Object.keys(before)){
            assert.ok(Object.hasOwn(after, key), 'Campo antigo removido: ' + key)
            if(JSON.stringify(before[key]) === JSON.stringify(after[key])) continue
            const property = node.properties.find(p => (p.key.name ?? p.key.value) === key)
            edits.push({start: property.value.start, end: property.value.end, text: JSON.stringify(after[key])})
        }
        const added = Object.keys(after).filter(key => !Object.hasOwn(before, key))
        if(added.length){
            const last = node.properties.at(-1)
            const comma = source.slice(last.end, node.end - 1).match(/^\s*,/)
            const position = last.end + (comma?.[0].length || 0)
            edits.push({start: position, end: position, text: (comma ? '' : ',') + added.map(key => '\n        ' + JSON.stringify(key) + ': ' + JSON.stringify(after[key])).join(',') + ','})
        }
    }
    if(!rebuild && next.length > site.products.length){
        const last = site.array.elements.at(-1)
        const comma = source.slice(last.end, site.array.end - 1).match(/^\s*,/)
        const position = last.end + (comma?.[0].length || 0)
        const text = next.slice(site.products.length).map(p => JSON.stringify(p, null, 4).split('\n').map(line => '    ' + line).join('\n')).join(',\n\n')
        edits.push({start: position, end: position, text: (comma ? '' : ',') + '\n\n' + text + ','})
    }
    let result = source
    for(const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end)
    assert.deepEqual(readProducts(result), next)
    return result
}

export function latestBatches(history) { return history.batches.filter(b => !b.legacy).slice(-2) }
export function noveltyIds(history) {
    // O histórico conserva lotes anteriores; somente o último lançamento é Novo.
    return new Set(latestBatches(history).at(-1)?.productIds || [])
}
export function isBlackFridayEnabled(history) {
    // Históricos antigos conservam sua política; o encerramento atual é explícito e persistente.
    return history.campaigns?.blackFriday?.active !== false
}
export function promotionalCents(p) {
    if(!Number.isFinite(p.precoRegular) || p.precoRegular <= 0 || p.blackFriday === false || p.novidade === true) return null
    const regular = Math.round(p.precoRegular * 100), promo = Math.round(regular * 85 / 100)
    return promo > 0 && promo < regular ? promo : null
}
export function regularPrice(supplierCents) {
    return Number.isSafeInteger(supplierCents) && supplierCents > 0 ? Math.round(supplierCents * 190 / 100) / 100 : null
}

export function applyBatches(products, history) {
    const novel = noveltyIds(history), records = new Map(history.products.map(p => [p.id, p]))
    const campaignEnabled = isBlackFridayEnabled(history)
    return products.map(p => {
        const novidade = novel.has(productId(p, products)), record = records.get(productId(p, products))
        assert.ok(record, 'Produto sem histórico.')
        const blackFriday = campaignEnabled && !novidade && record.blackFridayEligible
        const result = {...p, novidade}
        // Mantém campos ausentes dos antigos quando o comportamento público já é equivalente.
        if(Object.hasOwn(p, 'blackFriday') || !blackFriday) result.blackFriday = blackFriday
        const cents = promotionalCents(result)
        if(!campaignEnabled) result.precoBlackFriday = null
        else if(Object.hasOwn(p, 'precoBlackFriday') && (p.blackFriday !== false) !== blackFriday) result.precoBlackFriday = cents === null ? null : cents / 100
        return result
    })
}

export function validateProducts(products, history, before = products) {
    assert.equal(history.schemaVersion, 1)
    assert.equal(history.source.url, SOURCE_URL)
    if(history.campaigns?.blackFriday !== undefined) assert.equal(typeof history.campaigns.blackFriday.active, 'boolean', 'Estado da campanha inválido.')
    assert.ok(!/"(?:precoBase|supplierPriceCents|precoFornecedor|custo)"/i.test(JSON.stringify(history)), 'Histórico contém custo interno.')
    assert.ok(history.products.length >= history.baseline.productCount, 'Registro histórico perdeu produtos.')
    const ids = products.map(p => productId(p, products))
    assert.equal(new Set(ids).size, products.length, 'Identidades duplicadas.')
    assert.equal(new Set(products.map(p => productSlug(p, products))).size, products.length, 'Colisão de deep links.')
    const records = new Map(history.products.map(p => [p.id, p]))
    assert.equal(records.size, history.products.length)
    const images = new Map()
    for(const product of products){
        if(!images.has(product.imagem)) images.set(product.imagem, [])
        images.get(product.imagem).push(product)
    }
    for(const shared of images.values()){
        if(shared.length < 2) continue
        assert.ok(shared.every(p => p.imagemCompartilhada === true), 'Caminho de imagem reutilizado sem confirmação.')
        const bindings = shared.map(p => records.get(productId(p, products))?.evidence?.occurrences?.filter(o => !['rejected','other-variant'].includes(o.role)) || [])
        assert.ok(bindings.every(list => list.length), 'Imagem compartilhada sem vínculo próprio por peça.')
        const common = bindings[0].filter(first => bindings.every(list => list.some(o => o.imageSha256 === first.imageSha256)))
        assert.ok(common.length && new Set(bindings.flatMap(list => list.map(o => o.sourceKey))).size >= shared.length, 'Imagem compartilhada sem evidência da fonte.')
        assert.equal(new Set(shared.map(p => p.categoria)).size, shared.length, 'Reuso entre peças da mesma categoria exige revisão de identidade.')
    }
    const consolidated=history.products.filter(record=>Boolean(record.consolidatedInto))
    const archived = history.products.filter(record => Boolean(record.archivedAt))
    const archivedIds = new Set(archived.map(record => record.id))
    assert.equal(records.size-archived.length-consolidated.length, products.length, 'Registros ativos não correspondem ao catálogo público.')
    const reservedSlugs = new Set(products.map(p=>productSlug(p,products)))
    for(const record of consolidated){
        assert.ok(!record.archivedAt&&record.consolidationReason==='mesmo-modelo-outra-cor','Consolidação não pode simular ausência.')
        assert.ok(typeof record.consolidatedAt==='string'&&Number.isFinite(Date.parse(record.consolidatedAt))&&record.snapshot,'Consolidação sem snapshot/data.')
        assert.equal(record.snapshot.identityKey,record.id)
        const target=products.find(p=>productId(p,products)===record.consolidatedInto)
        assert.ok(target?.variacoes?.some(v=>v.id===record.consolidatedVariationId),'Consolidação sem cor de destino.')
        const slug=record.publicSlug||record.snapshot.slug
        assert.ok(slug===record.snapshot.slug&&!reservedSlugs.has(slug),'Deep link consolidado foi reutilizado.')
        assert.ok(!ids.includes(record.id),'Cor consolidada continua como produto duplicado.')
        reservedSlugs.add(slug)
    }
    for(const record of archived){
        assert.ok(typeof record.archivedAt==='string' && Number.isFinite(Date.parse(record.archivedAt)), 'Data de arquivamento inválida.')
        assert.equal(record.archiveReason, 'ausente-na-fonte', 'Motivo de arquivamento inválido.')
        assert.ok(record.snapshot && typeof record.snapshot==='object' && !Array.isArray(record.snapshot), 'Arquivamento sem dados de restauração.')
        for(const field of ['nome','categoria','preco','precoRegular','tamanhos','cores','imagem','codigoFornecedor','novidade','disponivel','entregaRapida']) assert.ok(Object.hasOwn(record.snapshot,field),'Snapshot incompleto: '+field)
        assert.ok(typeof record.snapshot.nome==='string' && record.snapshot.nome.trim() && CATEGORIES.includes(record.snapshot.categoria),'Identificação do snapshot inválida.')
        assert.equal(record.snapshot.preco,null)
        assert.ok(record.snapshot.precoRegular===null || Number.isFinite(record.snapshot.precoRegular)&&record.snapshot.precoRegular>0,'Preço público do snapshot inválido.')
        assert.ok(/^assets\/imagens\/produtos\/[a-z0-9][a-z0-9.-]*\.(?:png|jpe?g|webp)$/u.test(record.snapshot.imagem),'Imagem do snapshot inválida.')
        assert.equal(record.snapshot.disponivel,true)
        assert.equal(typeof record.snapshot.entregaRapida,'boolean')
        assert.equal(record.snapshot.identityKey,record.id,'Snapshot não preserva a identidade.')
        const slug=record.publicSlug || record.snapshot.slug
        assert.ok(typeof slug==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(slug), 'Snapshot não preserva o deep link.')
        assert.equal(record.snapshot.slug,slug)
        assert.ok(!reservedSlugs.has(slug), 'Deep link arquivado foi reutilizado.')
        reservedSlugs.add(slug)
        assert.ok(!ids.includes(record.id), 'Produto arquivado continua público.')
    }
    const batches = new Set(history.batches.map(b => b.id))
    assert.equal(batches.size, history.batches.length)
    for(const record of history.products){
        assert.ok(record.batchIds.length>0 && record.batchIds.every(id=>batches.has(id)),'Registro sem lote histórico válido.')
        for(const id of record.batchIds) assert.ok(history.batches.find(batch=>batch.id===id).productIds.includes(record.id),'Vínculo histórico incompleto.')
    }
    const codesBefore = new Map()
    const addKnownCode = (p,id) => {if(p.codigoFornecedor){if(!codesBefore.has(p.codigoFornecedor))codesBefore.set(p.codigoFornecedor,new Set());codesBefore.get(p.codigoFornecedor).add(id)}}
    before.forEach(p=>addKnownCode(p,productId(p,before)))
    history.products.filter(record=>record.snapshot&&(record.archivedAt||record.restoredAt)).forEach(record=>addKnownCode(record.snapshot,record.id))
    const codes = new Map()
    const novel = noveltyIds(history)
    const beforeIds = new Set(before.map(p=>productId(p,before)))
    for(const [index, p] of products.entries()){
        validateProductVariations(p)
        for(const field of ['nome', 'categoria', 'preco', 'tamanhos', 'cores', 'imagem', 'codigoFornecedor', 'novidade', 'disponivel', 'entregaRapida']) assert.ok(Object.hasOwn(p, field), 'Campo ausente: ' + field)
        assert.ok(typeof p.nome === 'string' && p.nome.trim() && !/[\x00-\x1f]/.test(p.nome))
        if(Object.hasOwn(p,'identityKey')) assert.ok(typeof p.identityKey==='string' && p.identityKey.trim() && !/[\x00-\x1f]/u.test(p.identityKey), 'Identidade explícita inválida.')
        if(Object.hasOwn(p,'slug')) assert.ok(typeof p.slug==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(p.slug), 'Deep link explícito inválido.')
        assert.ok(CATEGORIES.includes(p.categoria))
        assert.equal(p.preco, null)
        assert.ok(p.precoRegular === null || Number.isFinite(p.precoRegular) && p.precoRegular > 0)
        assert.ok(p.codigoFornecedor === null || typeof p.codigoFornecedor === 'string' && p.codigoFornecedor.trim())
        if(p.codigoFornecedor) codes.set(p.codigoFornecedor, (codes.get(p.codigoFornecedor) || 0) + 1)
        for(const field of ['tamanhos', 'cores']) assert.ok(p[field] === null || Array.isArray(p[field]) && p[field].length > 0 && p[field].every(v => typeof v === 'string' && v.trim() && v.length < 80) && new Set(p[field]).size === p[field].length, 'Campo inválido: ' + field)
        assert.equal(p.disponivel, true, 'Compra bloqueada.')
        assert.equal(typeof p.entregaRapida, 'boolean')
        assert.equal(p.novidade, novel.has(ids[index]), 'Novidade fora dos lotes autorizados.')
        if(p.novidade) assert.equal(p.blackFriday, false)
        if(!isBlackFridayEnabled(history)){
            assert.equal(p.blackFriday, false, 'Campanha encerrada não pode marcar produtos em Black Friday.')
            assert.equal(p.precoBlackFriday, null, 'Campanha encerrada não pode manter preço promocional.')
        }
        if(!beforeIds.has(ids[index]) && p.novidade) assert.equal(p.precoBlackFriday, null)
        assert.ok(/^assets\/imagens\/produtos\/[a-z0-9][a-z0-9.-]*\.(?:png|jpe?g|webp)$/.test(p.imagem), 'Caminho inválido.')
        assert.ok(records.has(ids[index]))
        const record = records.get(ids[index])
        assert.ok(!archivedIds.has(record.id), 'Registro arquivado foi renderizado.')
        assert.ok(record.batchIds.length > 0 && record.batchIds.every(id => batches.has(id)))
        for(const id of record.batchIds) assert.ok(history.batches.find(b => b.id === id).productIds.includes(ids[index]))
    }
    for(const batch of history.batches){
        assert.equal(new Set(batch.productIds).size, batch.productIds.length)
        for(const id of batch.productIds) assert.ok(records.get(id)?.batchIds.includes(batch.id))
    }
    for(const [code, count] of codes) assert.ok(count <= Math.max(1, codesBefore.get(code)?.size || 0), 'Colisão de código.')
    const fastDeliveryIds = [...products.filter(p=>p.entregaRapida).map(p=>productId(p,products)), ...[...archived,...consolidated].filter(record=>record.snapshot.entregaRapida).map(record=>record.id)]
    assert.deepEqual(fastDeliveryIds.sort(), [...history.baseline.fastDeliveryIds].sort(), 'Entrega rápida alterada.')
    const publicById = new Map(products.map(p=>[productId(p,products),p]))
    for(const previous of before){
        const id=productId(previous,before), record=records.get(id)
        const current=publicById.get(id) || (record?.archivedAt||record?.consolidatedInto ? record.snapshot : null)
        assert.ok(current,'Produto antigo desapareceu sem arquivamento restaurável.')
        for(const key of Object.keys(previous).filter(k => !['novidade', 'blackFriday', 'precoBlackFriday'].includes(k))) assert.deepEqual(current[key], previous[key], 'Dado antigo alterado: ' + key)
        assert.equal(productId(current, products), id, 'ID antigo alterado.')
        const currentSlug=publicById.has(id) ? productSlug(current,products) : record.publicSlug || current.slug
        assert.equal(currentSlug, productSlug(previous,before), 'Deep link antigo alterado.')
        if(!Object.hasOwn(previous,'identityKey') && Object.hasOwn(current,'identityKey')) assert.equal(current.identityKey,id,'Identidade legada migrada incorretamente.')
        if(!Object.hasOwn(previous,'slug') && Object.hasOwn(current,'slug')) assert.equal(current.slug,productSlug(previous,before),'Deep link legado migrado incorretamente.')
    }
    const publicPrice=p=>p.variacoes?.length?p.variacoes[0].precoRegular:p.precoRegular
    return {total: products.length, novidades: products.filter(p => p.novidade).length, blackFriday: products.filter(p => promotionalCents(p) !== null).length, entregaRapida: products.filter(p => p.entregaRapida).length, precosConfirmados: products.filter(p => publicPrice(p) !== null).length, consultarPreco: products.filter(p => publicPrice(p) === null).length}
}

export function assertRuntimeUnchanged(before, after) {
    const old = readSite(before), next = readSite(after)
    assert.equal(old.structured,next.structured,'Formato do catálogo foi alterado durante a transação.')
    const withoutData = site => {
        let source=site.source
        const ranges=[{node:site.array,text:'__PRODUTOS__'},...(site.archiveArray?[{node:site.archiveArray,text:'__ARQUIVADOS__'}]:[])]
        for(const {node,text} of ranges.sort((a,b)=>b.node.start-a.node.start)) source=source.slice(0,node.start)+text+source.slice(node.end)
        return source
    }
    assert.equal(withoutData(old),withoutData(next),'Código da loja foi alterado.')
    assert.ok(!/\bprecoBase\b|C:[\\/]Users[\\/]/i.test(after), 'Dado interno exposto.')
    assert.equal(after.match(/const WHATSAPP_NUMBER = '([^']+)'/)?.[1], before.match(/const WHATSAPP_NUMBER = '([^']+)'/)?.[1])
}
