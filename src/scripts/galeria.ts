// Galeria da página de produto: trilho com arraste nativo, miniaturas, setas, teclado, tela cheia com ampliação e tabela de medidas.
// Só aparece quando há fotos associadas com segurança; nas demais peças a página continua como era.
import type {GalleryImage} from '../types/galeria'

type Conjunto = {fotos: GalleryImage[]; medidas: GalleryImage[]}
const caminho = (f: GalleryImage, l: number) => `/assets/galeria/${f.h}/${l}.webp`
const conjuntoDe = (f: GalleryImage) => f.l.map(l => `${caminho(f, l)} ${l}w`).join(', ')
const maior = (f: GalleryImage) => caminho(f, f.l[f.l.length - 1]!)
// As miniaturas esperam a página carregar, para não disputar a rede com a foto principal.
// Uma imagem travada não segura as miniaturas por mais de 4 segundos.
const depoisDeCarregar = (f: () => void) => { if (document.readyState === 'complete') { f(); return } let feito = false; const uma = () => { if (!feito) { feito = true; f() } }; addEventListener('load', () => setTimeout(uma, 300), {once: true}); setTimeout(uma, 4000) }
const calmo = matchMedia('(prefers-reduced-motion: reduce)')

function el<K extends keyof HTMLElementTagNameMap>(nome: K, atributos: Record<string, string | boolean> = {}, ...filhos: (Node | string)[]) {
    const e = document.createElement(nome)
    for (const [k, v] of Object.entries(atributos)) if (v !== false) e.setAttribute(k, v === true ? '' : v)
    e.append(...filhos); return e
}
const seta = (sentido: 'anterior' | 'proxima') => el('button', {type: 'button', class: 'v3-seta v3-seta-' + sentido, 'aria-label': sentido === 'anterior' ? 'Foto anterior' : 'Próxima foto'}, el('span', {'aria-hidden': 'true'}, sentido === 'anterior' ? '←' : '→'))

// Trilho com encaixe: o arraste no celular é o próprio scroll do navegador.
function criarTrilho(trilho: HTMLElement, aoMudar: (i: number, total: number) => void) {
    let atual = 0
    const total = () => trilho.children.length
    const perto = (i: number) => { for (const j of [i, i + 1, i - 1]) trilho.children[j]?.querySelectorAll<HTMLImageElement>('img[data-srcset]').forEach(img => { img.srcset = img.dataset.srcset!; img.src = img.dataset.src!; delete img.dataset.srcset }) }
    const marcar = (i: number) => { atual = i; [...trilho.children].forEach((q, j) => q.toggleAttribute('inert', j !== i)); aoMudar(i, total()) }
    const ir = (i: number, animar = true) => { const n = (i + total()) % total(); perto(n); trilho.scrollTo({left: n * trilho.clientWidth, behavior: animar && !calmo.matches && Math.abs(n - atual) === 1 ? 'smooth' : 'instant'}); marcar(n) }
    let espera = 0
    trilho.addEventListener('scroll', () => { clearTimeout(espera); const i = Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth)); perto(i); espera = window.setTimeout(() => { if (i !== atual && i < total()) marcar(i) }, 90) }, {passive: true})
    trilho.addEventListener('keydown', e => { const alvo = {ArrowLeft: atual - 1, ArrowRight: atual + 1, Home: 0, End: total() - 1}[e.key]; if (alvo !== undefined && total() > 1) { e.preventDefault(); ir(alvo) } })
    new ResizeObserver(() => trilho.scrollTo({left: atual * trilho.clientWidth, behavior: 'instant'})).observe(trilho)
    return {ir, perto, atual: () => atual, zerar: () => { atual = 0; trilho.scrollTo({left: 0, behavior: 'instant'}); marcar(0) }}
}

function criarVisor(nome: string) {
    const titulo = el('h2', {id: 'v3-visor-titulo'}), contador = el('p', {class: 'v3-visor-contador', 'aria-live': 'polite'}), fechar = el('button', {type: 'button', class: 'v3-visor-fechar', autofocus: true}, 'Fechar ', el('span', {'aria-hidden': 'true'}, '×'))
    const zoom = el('button', {type: 'button', class: 'v3-visor-zoom', 'aria-pressed': 'false'}, 'Ampliar'), trilho = el('div', {class: 'v3-visor-trilho', tabindex: '0', role: 'group', 'aria-labelledby': 'v3-visor-titulo'}), antes = seta('anterior'), depois = seta('proxima')
    const dialogo = el('dialog', {class: 'v3-visor', 'aria-labelledby': 'v3-visor-titulo'}, el('div', {class: 'v3-visor-topo'}, titulo, contador, zoom, fechar), el('div', {class: 'v3-visor-palco'}, trilho, antes, depois))
    const ampliar = (sim: boolean, x = .5, y = .5) => { const q = trilho.children[controle.atual()] as HTMLElement | undefined; for (const outro of trilho.children) outro.classList.remove('ampliada'); q?.classList.toggle('ampliada', sim); trilho.classList.toggle('parado', sim); zoom.setAttribute('aria-pressed', String(sim)); zoom.textContent = sim ? 'Reduzir' : 'Ampliar'; if (sim && q) q.scrollTo({left: (q.scrollWidth - q.clientWidth) * x, top: (q.scrollHeight - q.clientHeight) * y, behavior: 'instant'}) }
    const controle = criarTrilho(trilho, (i, n) => { ampliar(false); contador.textContent = n > 1 ? `${i + 1} de ${n}` : ''; const parte = (trilho.children[i] as HTMLElement | undefined)?.dataset.parte; titulo.textContent = (dialogo.dataset.tipo === 'medidas' ? 'Tabela de medidas' : nome) + (parte ? ' · ' + parte : '') })
    let origem: HTMLElement | null = null
    fechar.addEventListener('click', () => dialogo.close()); antes.addEventListener('click', () => controle.ir(controle.atual() - 1)); depois.addEventListener('click', () => controle.ir(controle.atual() + 1))
    zoom.addEventListener('click', () => ampliar(zoom.getAttribute('aria-pressed') !== 'true'))
    trilho.addEventListener('click', e => { const img = (e.target as Element).closest('img'); if (!img) return; const r = img.getBoundingClientRect(); ampliar(zoom.getAttribute('aria-pressed') !== 'true', (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height) })
    dialogo.addEventListener('keydown', e => { if (document.activeElement !== trilho && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && trilho.children.length > 1) { e.preventDefault(); controle.ir(controle.atual() + (e.key === 'ArrowLeft' ? -1 : 1)) } })
    dialogo.addEventListener('close', () => { document.documentElement.classList.remove('v3-visor-aberto'); origem?.focus({preventScroll: true}) })
    document.body.append(dialogo)
    return (tipo: 'fotos' | 'medidas', imagens: {src: string; srcset?: string; alt: string; w?: number; a?: number; parte?: string}[], inicio: number, quem: HTMLElement) => {
        origem = quem; dialogo.dataset.tipo = tipo
        trilho.replaceChildren(...imagens.map(f => { const img = el('img', {alt: f.alt, decoding: 'async', 'data-src': f.src, 'data-srcset': f.srcset ?? f.src, sizes: '100vw', ...(f.w ? {width: String(f.w), height: String(f.a)} : {})}); return el('div', {class: 'v3-visor-quadro', ...(f.parte ? {'data-parte': f.parte} : {})}, img) }))
        antes.hidden = depois.hidden = imagens.length < 2
        dialogo.showModal(); document.documentElement.classList.add('v3-visor-aberto'); controle.ir(inicio, false)
    }
}

function iniciar(raiz: HTMLElement) {
    const dados = JSON.parse(raiz.dataset.galeria!) as Record<string, Conjunto>, nome = raiz.dataset.galeriaNome ?? 'produto', painel = document.querySelector<HTMLElement>('[data-v3-compra]')
    const figura = raiz.querySelector('figure')!, principal = figura.querySelector<HTMLImageElement>('[data-v3-foto]')!, ampliar = figura.querySelector<HTMLButtonElement>('[data-v3-ampliar]')!
    const trilho = el('div', {class: 'v3-trilho', tabindex: '0', role: 'group', 'aria-label': 'Fotos de ' + nome}), primeiro = el('div', {class: 'v3-quadro'}), antes = seta('anterior'), depois = seta('proxima'), contador = el('p', {class: 'v3-contador', 'aria-live': 'polite'}), minis = el('ul', {class: 'v3-miniaturas', 'aria-label': 'Escolher foto'}), medidas = el('button', {type: 'button', class: 'v3-medidas'}, 'Tabela de medidas')
    figura.prepend(trilho); primeiro.append(principal); trilho.append(primeiro); figura.append(antes, depois, contador); raiz.append(minis)
    const abrir = criarVisor(nome); let atual: Conjunto = {fotos: [], medidas: []}, chave: string | undefined
    const controle = criarTrilho(trilho, (i, n) => { contador.textContent = `${i + 1} de ${n}`; [...minis.children].forEach((li, j) => { const b = li.firstElementChild!; if (j === i) { b.setAttribute('aria-current', 'true'); const alvo = li as HTMLElement; minis.scrollTo({left: alvo.offsetLeft - minis.clientWidth / 2 + alvo.clientWidth / 2, behavior: calmo.matches ? 'instant' : 'smooth'}) } else b.removeAttribute('aria-current') }) })
    const alt = (i: number) => `${principal.alt}, foto ${i + 1}`
    const imagens = () => [{src: principal.getAttribute('src')!, srcset: principal.getAttribute('srcset') ?? undefined, alt: principal.alt}, ...atual.fotos.map((f, i) => ({src: maior(f), srcset: conjuntoDe(f), alt: alt(i + 1), w: f.w, a: f.a}))]
    const mostrar = (variacao: string) => {
        if (chave === variacao) return; chave = variacao; atual = dados[variacao] ?? {fotos: [], medidas: []}
        trilho.replaceChildren(primeiro, ...atual.fotos.map((f, i) => el('div', {class: 'v3-quadro'}, el('img', {alt: alt(i + 1), width: String(f.w), height: String(f.a), decoding: 'async', sizes: principal.sizes || '100vw', 'data-src': maior(f), 'data-srcset': conjuntoDe(f)}))))
        const mini = (src: string, i: number) => { const img = el('img', {alt: '', width: '64', height: '80', loading: 'lazy', decoding: 'async'}), b = el('button', {type: 'button', 'aria-label': `Ver foto ${i + 1}`}, img); depoisDeCarregar(() => { img.src = src }); b.addEventListener('click', () => controle.ir(i)); return el('li', {}, b) }
        const menor = principal.srcset.split(',')[0]?.trim().split(' ')[0] || principal.getAttribute('src')!
        minis.replaceChildren(mini(menor, 0), ...atual.fotos.map((f, i) => mini(caminho(f, f.l[0]!), i + 1)))
        const varias = atual.fotos.length > 0; antes.hidden = depois.hidden = contador.hidden = minis.hidden = !varias; medidas.hidden = !atual.medidas.length; controle.zerar()
    }
    antes.addEventListener('click', () => controle.ir(controle.atual() - 1)); depois.addEventListener('click', () => controle.ir(controle.atual() + 1))
    // A foto seguinte só é buscada quando a pessoa demonstra interesse na galeria.
    for (const ev of ['pointerenter', 'touchstart', 'focusin'] as const) figura.addEventListener(ev, () => controle.perto(controle.atual()), {once: false, passive: true})
    // O botão já existente passa a abrir a tela cheia com todas as fotos.
    ampliar.addEventListener('click', e => { e.stopImmediatePropagation(); abrir('fotos', imagens(), controle.atual(), ampliar) }, {capture: true}); ampliar.hidden = false
    principal.addEventListener('click', () => abrir('fotos', imagens(), 0, ampliar)); trilho.addEventListener('click', e => { if (e.target instanceof HTMLImageElement && e.target !== principal) abrir('fotos', imagens(), controle.atual(), ampliar) })
    medidas.addEventListener('click', () => abrir('medidas', atual.medidas.map(f => ({src: maior(f), srcset: conjuntoDe(f), alt: `Tabela de medidas de ${nome}${f.parte ? ' (' + f.parte.toLowerCase() + ')' : ''}`, w: f.w, a: f.a, parte: f.parte})), 0, medidas))
    // Acompanha a cor escolhida no painel de compra, que é montado e atualizado pelo script da loja.
    const sincronizar = () => { const card = painel?.querySelector<HTMLElement>('.produto'); if (!card) return; const tamanho = card.querySelector('.chips-tamanho') ?? card.querySelector('.tamanho-sacola') ?? card.querySelector('.escolha-tamanho'); if (tamanho && medidas.previousElementSibling !== tamanho) tamanho.after(medidas); mostrar(card.dataset.variacao ?? '') }
    mostrar(raiz.dataset.galeriaInicial ?? ''); if (painel) { painel.after(medidas); new MutationObserver(sincronizar).observe(painel, {childList: true, subtree: true, attributes: true, attributeFilter: ['data-variacao']}); sincronizar() }
}
document.querySelectorAll<HTMLElement>('.v3-galeria[data-galeria]').forEach(iniciar)
