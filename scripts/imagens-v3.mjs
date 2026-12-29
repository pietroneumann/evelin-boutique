import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {digest} from './catalogo/model.mjs'

// 672 px é a foto da página de produto num celular comum: mesma nitidez, sem baixar a de 800 px.
const widths = [160, 320, 480, 672, 800, 1200]
const encoding = {quality: 83, alphaQuality: 95, effort: 4}
const profile = digest(JSON.stringify({versions: sharp.versions, widths, encoding, pipeline: 2}))
const raster = /^assets\/(?:imagens|galeria\/capas)\/[a-z0-9/-]+\.(?:jpeg|jpg|png|webp)$/i
const nameOf = file => path.posix.basename(file, path.posix.extname(file))
const derivative = (file, photo, width) => `fotos-v3/${photo.hash.slice(0,24)}/${nameOf(file)}-${width}.webp`

export async function photosFor(root, assets) {
    const photos = {}
    for (const file of assets.filter(file => raster.test(file)).sort()) {
        const bytes = await fs.readFile(path.join(root, file))
        const meta = await sharp(bytes).metadata()
        if (!meta.width || !meta.height || meta.pages > 1) continue
        const {width, height} = meta.autoOrient
        const sizes = [...new Set(widths.map(size => Math.min(size, width)))]
        photos[file] = {hash: digest(bytes), width, height, sizes}
    }
    return photos
}

// Chaveada pelos bytes da foto e pela versão da transformação.
export async function preparePhotos(root, output, photos) {
    const cache = path.join(root, 'verificacao', 'v3-cache-fotos', profile)
    const pending = Object.entries(photos).values()
    async function generate() {
        for (const [file, photo] of pending) {
            for (const width of photo.sizes) {
                const relative = derivative(file, photo, width)
                const cached = path.join(cache, relative)
                const target = path.join(output, relative)
                try {
                    await fs.access(cached)
                } catch (error) {
                    if (error.code !== 'ENOENT') throw error
                    const bytes = await sharp(path.join(root, file)).autoOrient()
                        .resize({width, withoutEnlargement: true, fastShrinkOnLoad: false})
                        .withIccProfile('srgb').webp(encoding).toBuffer()
                    await fs.mkdir(path.dirname(cached), {recursive: true})
                    await fs.writeFile(cached, bytes, {flag: 'wx'}).catch(error => {
                        if (error.code !== 'EEXIST') throw error
                    })
                }
                await fs.mkdir(path.dirname(target), {recursive: true})
                await fs.copyFile(cached, target, fs.constants.COPYFILE_EXCL)
            }
        }
    }
    await Promise.all(Array.from({length: 4}, generate))
}

export function photoFiles(photos) {
    const result = new Map()
    for (const [file, photo] of Object.entries(photos)) {
        for (const width of photo.sizes) {
            const relative = derivative(file, photo, width)
            assert(!result.has(relative), 'Colisão de caminho derivado: '+relative)
            result.set(relative, {width, height: photo.height * width / photo.width})
        }
    }
    return result
}
