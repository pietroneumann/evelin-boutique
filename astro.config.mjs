import {defineConfig} from 'astro/config'
import {fileURLToPath} from 'node:url'

const verification = fileURLToPath(new URL('./verificacao/', import.meta.url)).replaceAll('\\','/')

export default defineConfig({
    site: 'https://evelinboutiquedelivery.com.br',
    output: 'static',
    trailingSlash: 'always',
    publicDir: './verificacao/v3-publico-vazio',
    outDir: process.env.EVELIN_V3_OUT ?? './verificacao/v3-rascunho',
    build: {format: 'directory', inlineStylesheets: 'always'},
    vite: {
        build: {assetsInlineLimit: 0},
        cacheDir: verification+'cache-v3-dev',
        server: {watch: {ignored: [verification+'**']}},
    },
    devToolbar: {enabled:false}
})
