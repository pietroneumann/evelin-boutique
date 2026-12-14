import {readFileSync} from 'node:fs'
import type {PhotoIndex} from '../types/photos'
import {responsivePhoto} from '../shared/photos'

const index: PhotoIndex = process.env.EVELIN_V3_PHOTOS
    ? JSON.parse(readFileSync(process.env.EVELIN_V3_PHOTOS, 'utf8'))
    : {}
export {index as photoIndex}

export function photoAttributes(file: string, sizes: string) {
    return {...responsivePhoto(index,file,sizes),src:'/'+file}
}
