export interface Presentation {
    imagem: string
    tamanhos: string[] | null
    precoRegular: number | null
    descricao?: string | null
}

export interface Variant extends Presentation {
    id: string
    nome: string
    entregaRapida?: boolean
}

export interface Product extends Presentation {
    identityKey: string
    slug: string
    nome: string
    categoria: string
    entregaRapida: boolean
    novidade: boolean
    imagemCompartilhada?: boolean
    ordemCatalogo?: number
    variacoes?: Variant[]
}

export interface ArchivedProduct {id:string; slug:string}
export interface Alias extends ArchivedProduct {produtoId:string; variacaoId:string}
export interface Storefront {
    products: Product[]
    archivedProducts: ArchivedProduct[]
    consolidatedProducts: Alias[]
}
