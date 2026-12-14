import assert from 'node:assert/strict'
import {parse} from 'parse5'

export const securityHeaders = [
    '/*',
    "  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; connect-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
    '  X-Content-Type-Options: nosniff',
    '  X-Frame-Options: DENY',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
    '',
].join('\n')

export function inspectPublicHtml(html){
    const bundles=new Set()
    function visit(node){
        const attrs=Object.fromEntries((node.attrs??[]).map(({name,value})=>[name,value]))
        assert(!Object.keys(attrs).some(key=>/^on/iu.test(key)),'Handler inline no HTML público.')
        if(node.tagName==='base')assert.equal(attrs.href,'/','Base do HTML inválida.')
        if(node.tagName==='iframe'||node.tagName==='object'||node.tagName==='embed')
            assert.fail('Incorporação de conteúdo executável não prevista.')
        if(node.tagName==='script'){
            if(attrs.type==='application/ld+json'){
                assert(!attrs.src,'Dados estruturados devem estar no próprio documento.')
                JSON.parse((node.childNodes??[]).map(child=>child.value??'').join(''))
            }else{
                assert(/^\/_astro\/[\w.-]+\.js$/u.test(attrs.src??''),'Script público fora da entrada Astro.')
                bundles.add(attrs.src.slice(1))
            }
        }
        for(const name of ['href','src','action']){
            if(attrs[name])assert.equal(new URL(attrs[name],'https://evelinboutiquedelivery.com.br/').protocol,'https:','Protocolo não autorizado em HTML público.')
        }
        if(node.tagName==='link' && /^\/_astro\/[\w.-]+\.css$/u.test(attrs.href??''))bundles.add(attrs.href.slice(1))
        for(const child of node.childNodes??[])visit(child)
    }
    visit(parse(html))
    return bundles
}
