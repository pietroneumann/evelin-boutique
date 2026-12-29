import dados from '../../data/storefront.json'
import type {Product, Storefront} from '../types/catalog'
import {exibir} from '../shared/exibicao'
import {items} from './galeria'

// A validação comercial integral roda antes do build no adaptador do importador.
export const catalog: Storefront = exibir<Storefront>(dados, items)
export const shopName = 'Evelin Boutique Delivery'
export const officialSite = 'https://evelinboutiquedelivery.com.br'
export const productPath = (slug: string) => '/produto/'+slug+'/'
export const categorySlug = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
export const categoryPath = (name: string) => '/categoria/'+categorySlug(name)+'/'
export const absolute = (value: string) => new URL(value,officialSite).href
// O snapshot armazena preço regular em reais, não em centavos.
export const priceLabel = (price: number | null) => price===null
    ? 'Consultar preço'
    : new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(price)
export const primary = (product: Product) => product.variacoes?.[0] ?? product
export const categories = [...new Set(catalog.products.map(p=>p.categoria))]
export const novelties = catalog.products.filter(p=>p.novidade).sort((a,b)=>(a.ordemCatalogo ?? 0)-(b.ordemCatalogo ?? 0))
export const fastDelivery = catalog.products.filter(p=>p.entregaRapida)
const names=new Map<string,number>()
for(const product of catalog.products)names.set(product.nome,(names.get(product.nome)??0)+1)

export function productSearchTitle(product:Product){
    if((names.get(product.nome)??0)<2)return product.nome
    // Os sufixos já identificam cadastros distintos sem alterar o nome público nem a URL.
    return product.nome+' — cadastro '+(product.slug.match(/-(\d+)$/u)?.[1] ?? '1')
}

export function productDescription(product: Product){
    return primary(product).descricao?.trim() || product.descricao?.trim()
        || `${product.nome} no catálogo da ${shopName}. Consulte detalhes e tamanhos pelo WhatsApp.`
}

export function productMetaDescription(product:Product){
    const description=productDescription(product).replace(/\s+/g,' ')
    const title=productSearchTitle(product)
    const summary=description.startsWith(product.nome) ? title+description.slice(product.nome.length) : title+'. '+description
    return summary.length<=160 ? summary : summary.slice(0,157).replace(/\s+\S*$/u,'')+'…'
}

const categoryGuides:Record<string,string>={
    Vestidos:'Explore os vestidos da boutique e compare as grades. Quando uma peça tiver mais de uma apresentação, abra os detalhes para ver a foto, os tamanhos e o preço de cada opção.',
    Blusas:'Encontre blusas para combinar com saias ou usar em sobreposições. Nos detalhes, consulte o tecido e o acabamento quando descritos, além dos tamanhos informados.',
    Saias:'Compare as saias pelas fotos e pelas descrições de corte e caimento. Use o filtro de tamanho para começar e confira a grade da apresentação escolhida.',
    Conjuntos:'Veja os conjuntos do catálogo e abra os detalhes para comparar as apresentações. As fotos e descrições ajudam a conferir o que compõe cada conjunto.',
    Camisas:'Consulte as camisas da coleção. Abra os detalhes para conferir a grade e, quando informados, o tecido e o tipo de fechamento.',
    Blazers:'Compare os blazers pelas fotos, tamanhos e detalhes de acabamento que constam no catálogo. Se houver mais de uma apresentação, confira cada opção no detalhe.',
    Outros:'Nesta seleção você encontra peças que ficam fora das categorias principais. Use a busca por nome e consulte a descrição para identificar o tipo de peça.',
}
export function categoryGuide(category:string){
    return categoryGuides[category] ?? 'Confira fotos e tamanhos de cada peça antes de solicitar um orçamento.'
}

export const collectionRoutes = [
    {route:'catalogo',title:'Catálogo',products:catalog.products},
    {route:'novidades',title:'Novidades',products:novelties,novidades:true},
    {route:'entrega-rapida',title:'Entrega rápida',products:fastDelivery,entrega:'entrega-rapida'},
    ...categories.map(categoria=>({route:'categoria/'+categorySlug(categoria),title:categoria,products:catalog.products.filter(p=>p.categoria===categoria),categoria}))
]
