import {parse,serializeOuter,type DefaultTreeAdapterTypes} from 'parse5'
import markup from '../../index.html?raw'
import {catalog,primary,productPath} from './catalog'
import {photoAttributes,photoIndex} from './photos'
import {canaisHero,paletasHero,selecionarDestaquesHero,textoSobreFundoHero} from '../shared/hero'
import {heroSizes} from '../shared/photos'

type Element=DefaultTreeAdapterTypes.Element
type Node=DefaultTreeAdapterTypes.Node
function element(node:Node): node is Element {return 'attrs' in node}
function children(node:Node):Node[]{return 'childNodes' in node ? node.childNodes : []}
function find(node:Node,test:(el:Element)=>boolean):Element|undefined{
    if(element(node)&&test(node))return node
    for(const child of children(node)){
        const found=find(child,test)
        if(found)return found
    }
}
const document=parse(markup)
const byTag=(tag:string)=>find(document,el=>el.tagName===tag)!
const byId=(id:string)=>find(document,el=>el.attrs.some(a=>a.name==='id'&&a.value===id))!
const body=byTag('body')
const main=byTag('main')
const hero=byId('inicio')
const phrase=(node:Element,value:string)=>{node.childNodes=[{nodeName:'#text',value,parentNode:node}]}
const byClass=(node:Node,name:string)=>find(node,el=>el.attrs.some(a=>a.name==='class'&&a.value.split(' ').includes(name)))!
const html=(node:Node)=>serializeOuter(node as DefaultTreeAdapterTypes.ChildNode)
function applyAttributes(node:Element, values:Record<string, unknown>){
    for(const [name,value] of Object.entries(values)){
        if(value===undefined)continue
        node.attrs=node.attrs.filter(attribute=>attribute.name!==name)
        node.attrs.push({name,value:String(value)})
    }
}
const headline=find(hero,el=>el.tagName==='h2')!
headline.tagName='h1'
phrase(headline,'Vista o seu momento.')
phrase(byClass(hero,'hero-destaque'),'Moda feminina · Guarulhos')
phrase(byClass(hero,'hero-texto'),'Descubra as novidades da Evelin e escolha suas peças com atendimento pelo WhatsApp.')
phrase(byId('titulo-categorias'),'Escolha por categoria')
phrase(byId('titulo-novidades'),'Acabaram de chegar')
const heroLink=find(hero,el=>el.tagName==='a')!
applyAttributes(heroLink,{id:'hero-link'})
const highlights=selecionarDestaquesHero(catalog.products)
const first=highlights[0]
if(first){
    const file=primary(first).imagem
    const image=find(hero,el=>el.tagName==='img')!
    applyAttributes(image,{...photoAttributes(file,heroSizes),alt:first.nome,fetchpriority:'high',loading:'eager'})
    image.attrs=image.attrs.filter(attr=>attr.name!=='aria-hidden')
    const palette=paletasHero[first.identityKey]
    if(palette && palette.sha256===photoIndex[file]?.hash){
        applyAttributes(hero,{style:'--hero-fundo:'+palette.tecido+';--hero-texto-cor:'+textoSobreFundoHero(canaisHero(palette.tecido))})
    }
    const label=byId('hero-produto')
    phrase(label,first.nome+' · 1 / '+highlights.length)
    applyAttributes(heroLink,{href:productPath(first.slug)})
    phrase(heroLink,'Ver peça em destaque')
}
const headerNode=byTag('header')
const logo=find(headerNode,el=>el.tagName==='img')
if(logo)applyAttributes(logo,photoAttributes('assets/imagens/identidade/logo-evelin.png','64px'))
find(headerNode,el=>el.tagName==='h1')!.tagName='strong'
const tagline=find(byClass(headerNode,'marca'),el=>el.tagName==='p')
if(tagline)applyAttributes(tagline,{hidden:''})
const sections=children(main).filter(node=>element(node)&&node!==hero) as Element[]
const homeOrder=['beneficios-loja','categorias','novidades','entrega-selecao','catalogo','recentes','como-comprar','sobre','instagram','contato']
const order=(node:Element)=>homeOrder.indexOf(node.attrs.find(attr=>attr.name==='id'||attr.name==='class')?.value??'')
export const header=html(headerNode)
export const footer=html(byTag('footer'))
export const heroMarkup=html(hero)
export const mainMarkup=sections.sort((a,b)=>order(a)-order(b)).map(html).join('')
export const overlays=children(body).filter(el=>element(el)&&!['header','main','footer','script'].includes(el.tagName)).map(html).join('')
