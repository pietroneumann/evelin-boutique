export interface GalleryImage {
    /** Pasta em assets/galeria (hash dos bytes da origem). */
    h: string
    /** Larguras disponíveis. */
    l: number[]
    /** Largura e altura do maior arquivo. */
    w: number
    a: number
    /** Peça a que a tabela se refere, em conjuntos. */
    parte?: string
}
export interface GalleryItem {
    /** Foto do catálogo em vigor quando a galeria foi montada. Se ela mudar, a galeria deixa de valer. */
    principal: string
    /** Foto da fornecedora mostrada no lugar da `principal`, quando a do cadastro não existe na página dela. */
    capa?: {arquivo: string; h: string}
    fotos: GalleryImage[]
    medidas: GalleryImage[]
}
