// Lista os arquivos públicos da galeria e recusa qualquer dado interno da fornecedora no JSON.
import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'

export async function galleryFiles(root) {
    const texto = await fs.readFile(path.join(root, 'data/galerias.json'), 'utf8').catch(e => { if (e.code === 'ENOENT') return null; throw e })
    if (texto === null) return []
    return validar(JSON.parse(texto))
}
export const lerItens = async root => JSON.parse(await fs.readFile(path.join(root, 'data/galerias.json'), 'utf8').catch(e => { if (e.code === 'ENOENT') return '{"itens":{}}'; throw e })).itens
export function validar({versao, itens}) {
    assert.equal(versao, 1, 'Versão desconhecida de data/galerias.json'); const arquivos = new Set()
    for (const [chave, item] of Object.entries(itens)) {
        assert.deepEqual(Object.keys(item).filter(k => k !== 'capa').sort(), ['fotos', 'medidas', 'principal'], 'Campo inesperado na galeria: ' + chave)
        assert(/^assets\/imagens\/[a-z0-9/-]+\.(?:jpe?g|png|webp)$/iu.test(item.principal), 'Foto principal inválida: ' + chave)
        if ('capa' in item) {
            assert(item.capa && Object.keys(item.capa).sort().join() === 'arquivo,h' && /^[0-9a-f]{24}$/u.test(item.capa.h) && /^assets\/galeria\/capas\/[a-z0-9-]+\.jpg$/u.test(item.capa.arquivo) && item.capa.arquivo.endsWith('-' + item.capa.h.slice(0, 12) + '.jpg'), 'Capa inválida: ' + chave)
            arquivos.add(item.capa.arquivo)
        }
        for (const f of [...item.fotos, ...item.medidas]) {
            assert(Object.keys(f).every(k => ['h', 'l', 'w', 'a', 'parte'].includes(k)) && /^[0-9a-f]{24}$/u.test(f.h) && f.l.length && f.l.every(Number.isInteger) && f.w === f.l.at(-1) && Number.isInteger(f.a), 'Imagem de galeria inválida: ' + chave)
            for (const l of f.l) arquivos.add(`assets/galeria/${f.h}/${l}.webp`)
        }
    }
    return [...arquivos].sort()
}
