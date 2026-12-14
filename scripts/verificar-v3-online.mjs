import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'
import {DOMAIN} from './pages-configuracao.mjs'
import {digest} from './catalogo/model.mjs'

const origin = 'https://' + DOMAIN
const build = path.resolve(process.argv[2] ?? 'verificacao/publicacao/v3')
const files = ['index.html', 'script.js', 'style.css', 'catalogo-publico.json', 'imagens-v3.json', 'sitemap.xml', 'robots.txt']
const expected = new Map(await Promise.all(files.map(async file => [file, digest(await fs.readFile(path.join(build, file)))])))
const request = (route, method = 'GET') => fetch(origin + route, {
    method, redirect:'error', cache:'no-store', signal:AbortSignal.timeout(15000)
})

async function verifyFile(file) {
    const route = file === 'index.html' ? '/' : '/' + file
    const response = await request(route)
    assert.equal(response.status, 200, route)
    assert(!/noindex/i.test(response.headers.get('x-robots-tag') ?? ''), route + ' recebeu bloqueio de indexação.')
    const bytes = Buffer.from(await response.arrayBuffer())
    assert.equal(digest(bytes), expected.get(file), route + ' difere do artefato aprovado.')
    return bytes
}

for(let attempt = 0; ; attempt++){
    try{
        await Promise.all(files.map(verifyFile))
        break
    }catch(error){
        if(attempt === 11) throw error
        await wait(5000)
    }
}

for(const route of ['/verificacao/', '/data/catalog-history.json', '/.git/config', '/_headers', '/scripts/build-v3.mjs']){
    assert.equal((await request(route, 'HEAD')).status, 404, route)
}
const home = await fs.readFile(path.join(build, 'index.html'), 'utf8')
const bundle = [...home.matchAll(/(?:src|href)="(\/_astro\/[^"]+)"/g)].map(match => match[1])
assert(bundle.length, 'Nenhum bundle Astro foi encontrado.')
for(const route of new Set(bundle)){
    assert.equal((await request(route, 'HEAD')).status, 200, route)
}
console.log(JSON.stringify({https:true, indexable:true, exactFiles:files.length, internalBlocked:true, bundles:bundle.length}))
