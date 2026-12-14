import type {Storefront} from '../types/catalog'
import type {PhotoIndex} from '../types/photos'
import {canaisHero,paletasHero,selecionarDestaquesHero,textoSobreFundoHero} from '../shared/hero'
import {heroSizes,responsivePhoto} from '../shared/photos'
import {emitCommerceEvent} from './commerce-events'

const root=window as Window & Partial<{produtos:Storefront['products'];produtosArquivados:Storefront['archivedProducts'];produtosConsolidados:Storefront['consolidatedProducts']}>
let started=false

export async function startStore(){
    if(started)return
    started=true
    try {
        const [response,index]=await Promise.all([
            fetch('/catalogo-publico.json'),
            fetch('/imagens-v3.json',{signal:AbortSignal.timeout?.(2500),priority:'low'})
                .then(async response=>{
                    if(!response.ok)return {}
                    const data:unknown=await response.json()
                    return data && typeof data==='object' && !Array.isArray(data) ? data as PhotoIndex : {}
                })
                .catch(()=>({})),
        ])
        if(!response.ok)throw new Error('Catálogo temporariamente indisponível.')
        const data:Storefront=await response.json()
        if(!Array.isArray(data?.products)||!Array.isArray(data.archivedProducts)||!Array.isArray(data.consolidatedProducts))
            throw new Error('Catálogo inválido.')
        root.produtos=data.products
        root.produtosArquivados=data.archivedProducts
        root.produtosConsolidados=data.consolidatedProducts
        Object.assign(root,{evelinEvento:emitCommerceEvent,canaisHero,paletasHero,selecionarDestaquesHero,textoSobreFundoHero,fotosV3:{
            index, heroSizes, attributes:(file:string,sizes:string)=>responsivePhoto(index,file,sizes),
        }})
        const script=document.createElement('script')
        script.src='/script.js'
        script.addEventListener('error',notify,{once:true})
        document.head.append(script)
    } catch {notify()}
}

function notify(){
    const aviso=document.querySelector('#aviso-v3')
    if(aviso instanceof HTMLElement)aviso.hidden=false
}
