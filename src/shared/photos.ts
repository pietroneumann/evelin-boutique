import type {PhotoIndex} from '../types/photos'

export const heroSizes = '(max-width: 480px) 240px, (max-width: 768px) 340px, 420px'

export function responsivePhoto(index: PhotoIndex, file: string, sizes: string) {
    const photo = index[file]
    const name = file.split('/').at(-1)?.replace(/\.[^.]+$/, '')
    return photo && name ? {
        srcset: photo.sizes.map(w=>'/fotos-v3/'+photo.hash.slice(0,24)+'/'+name+'-'+w+'.webp '+w+'w').join(', '),
        sizes, width: photo.width, height: photo.height,
    } : {}
}
