import test from 'node:test'
import assert from 'node:assert/strict'
import {inspectPublicHtml,securityHeaders} from '../scripts/politica-v3.mjs'

test('o artefato aceita módulos do Astro e JSON-LD inerte',()=>{
    const approved='<base href="/"><script type="application/ld+json">{"@type":"Product"}</script><script type="module" src="/_astro/foto.A1.js"></script>'
    assert.deepEqual([...inspectPublicHtml(approved)],['_astro/foto.A1.js'])
    assert.match(securityHeaders,/script-src 'self';/)
    assert.match(securityHeaders,/frame-ancestors 'none';/)
})

test('a política pública rejeita JavaScript inline, embeds e scripts de terceiros',()=>{
    assert.throws(()=>inspectPublicHtml('<script>void 0</script>'),/fora da entrada Astro/)
    assert.throws(()=>inspectPublicHtml('<script src="https://example.test/main.js"></script>'),/fora da entrada Astro/)
    assert.throws(()=>inspectPublicHtml('<button onclick="return false">OK</button>'),/Handler inline/)
    assert.throws(()=>inspectPublicHtml('<iframe src="/"></iframe>'),/Incorporação/)
    assert.throws(()=>inspectPublicHtml('<base href="https://example.test/">'),/Base/)
})
