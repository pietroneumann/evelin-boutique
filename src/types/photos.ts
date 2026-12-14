export interface Photo {
    hash: string
    width: number
    height: number
    sizes: number[]
}
export type PhotoIndex = Record<string, Photo>
