import type {Storefront} from '../types/catalog'
import type {GalleryItem} from '../types/galeria'

type Itens = Record<string, Pick<GalleryItem, 'principal' | 'capa'>>
const capaDe = (itens: Itens, id: string, variacao: string | undefined, imagem: string) => {
    const item = itens[id + '|' + (variacao ?? '')]
    return item?.capa && item.principal === imagem ? item.capa.arquivo : imagem
}

/**
 * O catálogo como o site mostra: onde a galeria traz uma capa, ela entra no lugar da foto do cadastro.
 * O cadastro (data/storefront.json) não muda, porque a foto faz parte do identificador do produto e da comparação semanal.
 * Se a foto do cadastro mudar depois, a capa deixa de valer sozinha.
 */
export function exibir<S extends Storefront>(site: S, itens: Itens): S {
    return {...site, products: site.products.map(p => {
        if (!p.variacoes?.length) return {...p, imagem: capaDe(itens, p.identityKey, undefined, p.imagem)}
        const variacoes = p.variacoes.map(v => ({...v, imagem: capaDe(itens, p.identityKey, v.id, v.imagem)}))
        const dona = p.variacoes.findIndex(v => v.imagem === p.imagem)
        return {...p, imagem: variacoes[dona]?.imagem ?? p.imagem, variacoes}
    })}
}
