import {existsSync, readFileSync} from 'node:fs'
import type {GalleryImage, GalleryItem} from '../types/galeria'

const file = 'data/galerias.json'
export const items: Record<string, GalleryItem> = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).itens : {}

/** Galeria de uma apresentação; `photo` é a foto mostrada (a capa, quando existe). Vazia se a foto do cadastro mudou desde a montagem. */
export function galleryOf(productId: string, variationId: string | undefined, photo: string): GalleryItem | undefined {
    const item = items[productId + '|' + (variationId ?? '')]
    return item && (item.capa?.arquivo ?? item.principal) === photo ? item : undefined
}
export const galleryPath = (image: GalleryImage, width: number) => '/assets/galeria/' + image.h + '/' + width + '.webp'
export const gallerySrcset = (image: GalleryImage) => image.l.map(w => galleryPath(image, w) + ' ' + w + 'w').join(', ')
export const largest = (image: GalleryImage) => image.l.at(-1) as number
