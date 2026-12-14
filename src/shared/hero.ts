import type {Product} from '../types/catalog'

export function selecionarDestaquesHero(lista: Product[]) {
    const recentes = lista.filter(p => p.novidade && p.imagem && !p.imagemCompartilhada)
        .sort((a,b) => (a.ordemCatalogo ?? Infinity) - (b.ordemCatalogo ?? Infinity))
    const fortes = recentes.filter(p => ['Vestidos','Conjuntos'].includes(p.categoria) && Number.isFinite((p.variacoes?.[0] ?? p).precoRegular))
    return (fortes.length >= 3 ? fortes : recentes).slice(0,5)
}

export function canaisHero(cor:string) {
    return [1,3,5].map(i=>parseInt(cor.slice(i,i+2),16))
}

export function textoSobreFundoHero(canais:number[]) {
    const linear=canais.map(c=>c/255).map(c=>c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4)
    const luminancia=(linear[0] ?? 0)*.2126+(linear[1] ?? 0)*.7152+(linear[2] ?? 0)*.0722
    return (luminancia+.05)/.05 >= 1.05/(luminancia+.05) ? '#000000' : '#FFFFFF'
}

// O SHA-256 se refere à foto original da qual derivam os tamanhos servidos.
export const paletasHero: Record<string, {foto:string; sha256:string; tecido:string}> = {
    'modelo:eea5c86b9b9da8f85c34172a': {foto:'vestido-carmita-81477ad2e932.jpg', sha256:'81477ad2e9324adf50141f786a2742d6e18257d6cf1e3c1611e79ab0d7a25cdd', tecido:'#791F2C'},
    'modelo:cbab30bc0b6866572d85a5f3': {foto:'vestido-daniele-00fe1cab112e.jpg', sha256:'00fe1cab112e74fbb7bcb4cf61a90612c8487da2d1472901ae89496f917f130f', tecido:'#B99365'},
    'modelo:9cf246eceacbde52834076f1': {foto:'vestido-olivia-a05506a24c87.jpg', sha256:'a05506a24c876afa5aa71a87d87e6357a32fd483aa805086bcdbfabe14254879', tecido:'#8C1851'},
    'modelo:5a80c5e5eebd3ad8f2b78098': {foto:'vestido-leticia-141ce808012a.jpg', sha256:'141ce808012ae36647818e2bf1311cc2a3efaa1ef32aa499937b22662a412951', tecido:'#CBAD8F'},
    'modelo:fa1e4c759e4cb786adecdaec': {foto:'vestido-melania-73be67480894.jpg', sha256:'73be67480894b0f28c10f15c7651e6217f20c9ee03dd0369d5407a39a3123bf3', tecido:'#18362E'}
}
