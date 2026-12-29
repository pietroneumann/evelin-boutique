/* 02. Configuração, índices e referências do DOM */

const WHATSAPP_NUMBER = '5511927322981'
const produtosPorLote = 24
const limiteRecentes = 8
const campanhaBlackFriday = {ativa: false, desconto: 15}
const categoriasDisponiveis = [...new Set(produtos.map(produto => produto.categoria))]
const tamanhosDisponiveis = [...new Set(produtos.flatMap(tamanhosDoModelo))].sort(ordenarTamanhos)
const consolidadosPorId = new Map(produtosConsolidados.map(alias => [alias.id, alias]))
const contagemCodigos = new Map()
produtos.forEach(produto => {
    if(produto.codigoFornecedor) contagemCodigos.set(produto.codigoFornecedor, (contagemCodigos.get(produto.codigoFornecedor) || 0) + 1)
})
const produtosPorId = new Map(produtos.map(produto => [identificarProduto(produto), produto]))
const campoBusca = document.querySelector('#busca')
const campoOrdem = document.querySelector('#ordenacao')
const campoOrdemPreco = document.querySelector('#ordenacao-preco')
const campoTamanho = document.querySelector('#filtro-tamanho')
const campoEntrega = document.querySelector('#filtro-disponibilidade')
const campoPreco = document.querySelector('#filtro-preco')
const painelCatalogo = document.querySelector('#painel-catalogo')
const botaoAbrirCatalogo = document.querySelector('#abrir-catalogo')
const dialogoEscolhas = document.querySelector('#dialogo-escolhas')
const dialogoDetalhe = document.querySelector('#dialogo-produto')

/* 03. Estado da aplicação */

let categoriaAtual
let textoBuscaAtual = ''
let tamanhoAtual = ''
let ordemAtual = 'original'
let somenteNovidadesAtual = false
let somenteBlackFridayAtual = false
let entregaAtual = ''
let faixaPrecoAtual = ''
let limiteVisivel = produtosPorLote
let sequenciaControles = 0
let armazenamentoDisponivel = true
let favoritos = validarFavoritos(lerPreferencia('evelinFavoritos'))
let sacola = validarSacola(lerPreferencia('evelinSacola'))
let recentes = validarRecentes(lerPreferencia('evelinRecentes'))
let painelEscolhas = ''
let focoAnterior
let focoDetalhe

/* 04. Utilidades, identidade e armazenamento local */

function identificarProduto(produto) {
    if(typeof produto.identityKey === 'string' && produto.identityKey.trim()) return produto.identityKey
    if(produto.codigoFornecedor && contagemCodigos.get(produto.codigoFornecedor) === 1) return 'codigo:' + produto.codigoFornecedor
    return 'produto:' + JSON.stringify([produto.categoria, produto.nome, produto.imagem])
}

function resolverProdutoId(id) {
    return consolidadosPorId.get(id)?.produtoId || id
}

function variacoesDoProduto(produto) {
    return Array.isArray(produto?.variacoes) ? produto.variacoes : []
}

function produtoDaVariacao(produto, id) {
    const variacoes = variacoesDoProduto(produto)
    const variacao = id ? variacoes.find(opcao => opcao.id === id) : variacoes[0]
    if(!variacao) return produto
    return {...produto, imagem: variacao.imagem || produto.imagem, tamanhos: variacao.tamanhos,
        codigoFornecedor: variacao.codigoFornecedor, precoRegular: variacao.precoRegular,
        descricao: Object.hasOwn(variacao, 'descricao') ? variacao.descricao : produto.descricao,
        entregaRapida: Object.hasOwn(variacao, 'entregaRapida') ? variacao.entregaRapida : produto.entregaRapida,
        variacaoId: variacao.id, corSelecionada: variacao.nome}
}

function tamanhosDoModelo(produto) {
    const opcoes = variacoesDoProduto(produto)
    return opcoes.length ? [...new Set(opcoes.flatMap(opcao => opcao.tamanhos || []))] : produto.tamanhos || []
}

function produtoDoItem(item) {
    return produtoDaVariacao(produtosPorId.get(item.id), item.variacaoId)
}

function dadosDaCor(produto) {
    return produto.variacaoId ? {variacaoId: produto.variacaoId, cor: produto.corSelecionada,
        preco: obterPrecos(produto)?.atual ?? null, imagem: produto.imagem} : {}
}

function atribuirFoto(imagem, arquivo, sizes, imediato = false) {
    const responsiva = typeof fotosV3 === 'undefined' ? {} : fotosV3.attributes(arquivo, sizes)
    imagem.loading = imediato ? 'eager' : 'lazy'
    imagem.decoding = imediato ? 'auto' : 'async'
    if(responsiva.srcset){
        imagem.width = responsiva.width
        imagem.height = responsiva.height
        imagem.sizes = responsiva.sizes
        imagem.srcset = responsiva.srcset
    } else {
        for(const atributo of ['width','height','sizes','srcset']) imagem.removeAttribute(atributo)
    }
    imagem.src = arquivo
}

const larguraFotoCard = '(max-width: 480px) 90vw, (max-width: 1000px) 44vw, 300px'
const larguraFotoDetalhe = '(max-width: 600px) 89vw, 470px'

const amostrasVisiveis = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for(const entry of entries){
        if(!entry.isIntersecting) continue
        const img = entry.target
        atribuirFoto(img, img.dataset.amostra, '28px')
        amostrasVisiveis.unobserve(img)
    }
}) : null

function criarAmostras(produto, variacoes){
    const faixa = document.createElement('div')
    faixa.className = 'amostras-variacoes'
    if(!variacoes.length) return faixa
    faixa.setAttribute('role', 'group')
    faixa.setAttribute('aria-label', 'Variações de ' + produto.nome)
    for(const opcao of variacoes){
        const botao = document.createElement('button')
        botao.type = 'button'
        botao.dataset.acao = 'variacao'
        botao.dataset.variacao = opcao.id
        botao.setAttribute('aria-pressed', String(opcao.id === produto.variacaoId))
        botao.setAttribute('aria-label', opcao.nome)
        botao.title = opcao.nome
        const img = document.createElement('img')
        img.alt = ''
        img.dataset.amostra = opcao.imagem || produto.imagem
        if(amostrasVisiveis) amostrasVisiveis.observe(img)
        else atribuirFoto(img, img.dataset.amostra, '28px')
        botao.append(img)
        faixa.append(botao)
    }
    return faixa
}

function sincronizarLinkDaPeca(card, produto){
    const link = card.querySelector('.link-peca-v3')
    if(!link) return
    const url = new URL(linkProduto(produto))
    const tamanho = card.querySelector('.tamanho-sacola')?.value
    if(tamanho) url.searchParams.set('tamanho', tamanho)
    link.href = url.href
}

function atualizarVariacaoDoCard(card, variacaoId) {
    const base = produtosPorId.get(card.dataset.produto)
    if(!variacoesDoProduto(base).some(opcao => opcao.id === variacaoId)) return
    const produto = produtoDaVariacao(base, variacaoId)
    const seletor = card.querySelector('.tamanho-sacola')
    const tamanhoAnterior = seletor.value
    card.dataset.variacao = variacaoId
    const imagem = card.querySelector('.area-imagem-produto img')
    atribuirFoto(imagem, produto.imagem, card.classList.contains('produto--vitrine') ? larguraFotoCard : larguraFotoDetalhe)
    imagem.alt = produto.nome + ' — ' + produto.corSelecionada
    const fotoPagina = card.closest('.v3-detail')?.querySelector('[data-v3-foto]')
    if(fotoPagina)mostrarFotoProdutoV3(fotoPagina,produto)
    card.querySelector('.tamanhos-produto').textContent = produto.tamanhos === null ? 'Tamanhos: consultar' : 'Tamanhos: ' + produto.tamanhos.join(', ')
    seletor.replaceChildren(new Option(produto.tamanhos === null ? 'Consultar tamanho' : 'Escolha o tamanho', ''))
    seletor.disabled = produto.tamanhos === null || !estaDisponivel(produto)
    seletor.required = produto.tamanhos !== null
    produto.tamanhos?.forEach(tamanho => seletor.add(new Option(tamanho, tamanho)))
    if(produto.tamanhos?.includes(tamanhoAnterior)) seletor.value = tamanhoAnterior
    card.querySelector('.preco').replaceWith(criarPreco(produto))
    const descricao = card.querySelector('.descricao-produto')
    if(descricao) descricao.textContent = produto.descricao || ''
    card.classList.toggle('produto-entrega-rapida', temEntregaRapida(produto))
    const etiquetas = card.querySelector('.etiquetas-produto')
    const entrega = etiquetas.querySelector('.etiqueta-entrega-rapida')
    if(!temEntregaRapida(produto)) entrega?.remove()
    else if(!entrega){
        const selo = document.createElement('span')
        selo.className = 'etiqueta-entrega-rapida'
        selo.textContent = 'ENTREGA RÁPIDA'
        etiquetas.prepend(selo)
    }
    card.querySelectorAll('[data-acao="variacao"]').forEach(botao => botao.setAttribute('aria-pressed', String(botao.dataset.variacao === variacaoId)))
    const quantidade = Number(card.querySelector('.quantidade-produto input')?.value || 1)
    card.querySelector('.botao-whatsapp').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagem(produto, seletor.value || null, quantidade))
    sincronizarLinkDaPeca(card, produto)
    const faixa = card.querySelector('.amostras-variacoes')
    const atual = faixa?.querySelector('[aria-pressed="true"]')
    if(atual){
        const area = faixa.getBoundingClientRect()
        const botao = atual.getBoundingClientRect()
        if(botao.left < area.left) faixa.scrollLeft += botao.left - area.left
        else if(botao.right > area.right) faixa.scrollLeft += botao.right - area.right
    }
    sincronizarChipsTamanho(card)
    avisarPreferencia(produto.corSelecionada + ' selecionada. ' + (produto.tamanhos === null ? 'Consulte os tamanhos.' : 'Tamanhos: ' + produto.tamanhos.join(', ') + '.'))
}

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
}

function ordenarTamanhos(a, b) {
    // Esta lista define só a precedência; as opções vêm exclusivamente dos produtos.
    const grade = ['PP', 'P', 'M', 'G', 'GG', 'EXG']
    const grupo = tamanho => grade.includes(tamanho) ? 0 : /^\d+$/.test(tamanho) ? 1 : 2
    const diferenca = grupo(a) - grupo(b)
    if(diferenca) return diferenca
    if(grupo(a) === 0) return grade.indexOf(a) - grade.indexOf(b)
    if(grupo(a) === 1) return Number(a) - Number(b) || a.localeCompare(b, 'pt-BR')
    return a.localeCompare(b, 'pt-BR', {numeric: true})
}

function formatarPreco(preco) {

    return preco
        .toFixed(2)
        .replace('.', ',')
}

function estaDisponivel(produto) {
    // A permissão de compra é independente do benefício de entrega.
    return produto?.disponivel === true
}

function temEntregaRapida(produto) {
    return produto?.entregaRapida === true
}

function obterPrecos(produto) {
    produto = produtoDaVariacao(produto, produto?.variacaoId)
    if(!produto) return null
    if(!Number.isFinite(produto.precoRegular) || produto.precoRegular <= 0) return null
    const regular = Math.round(produto.precoRegular * 100)
    // As duas coleções mais recentes ficam fora da campanha, mesmo com preço confirmado.
    const oferta = Math.round(regular * (100 - campanhaBlackFriday.desconto) / 100)
    const promocional = campanhaBlackFriday.ativa && produto.blackFriday !== false && produto.novidade !== true && oferta > 0 && oferta < regular ? oferta : null
    return {regular, promocional, atual: promocional ?? regular}
}

function participaDaBlackFriday(produto) {
    // Coleções recentes excluídas da campanha exibem somente o preço regular.
    return obterPrecos(produto)?.promocional != null
}

function moeda(centavos) {
    return (centavos / 100).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
}

function criarPreco(produto) {
    const area = document.createElement('div')
    area.className = 'preco'
    const valores = obterPrecos(produto)
    if(!valores){
        area.textContent = 'Consultar preço'
    } else if(valores.promocional !== null){
        const regular = document.createElement('del')
        regular.className = 'preco-regular'
        regular.setAttribute('aria-label', 'Preço regular: ' + moeda(valores.regular))
        regular.textContent = moeda(valores.regular)
        const promocional = document.createElement('strong')
        promocional.className = 'preco-promocional'
        promocional.setAttribute('aria-label', 'Preço Black Friday: ' + moeda(valores.promocional))
        promocional.textContent = moeda(valores.promocional)
        const desconto = document.createElement('span')
        desconto.className = 'desconto-black-friday'
        desconto.textContent = campanhaBlackFriday.desconto + '% OFF'
        area.append(regular, promocional, desconto)
    } else {
        area.textContent = moeda(valores.regular)
    }
    return area
}

function resumirSacola(itens = sacola) {
    let total = 0
    let consultar = 0
    let indisponiveis = 0
    itens.forEach(item => {
        const produto = produtoDoItem(item)
        if(!produto || !estaDisponivel(produto)){ indisponiveis += item.quantidade; return }
        const valores = obterPrecos(produto)
        if(valores) total += valores.atual * item.quantidade
        else consultar += item.quantidade
    })
    return {total, consultar, indisponiveis}
}

function tamanhoValido(produto, tamanho) {
    return produto.tamanhos === null ? tamanho === null : typeof tamanho === 'string' && produto.tamanhos.includes(tamanho)
}

function lerPreferencia(chave) {
    try {
        const dados = JSON.parse(localStorage.getItem(chave) || '[]')
        return Array.isArray(dados) ? dados : []
    } catch {
        // JSON inválido ou armazenamento bloqueado não impede o catálogo de funcionar.
        return []
    }
}

function salvarPreferencia(chave, dados) {
    try {
        localStorage.setItem(chave, JSON.stringify(dados))
        armazenamentoDisponivel = true
    } catch {
        armazenamentoDisponivel = false
        avisarPreferencia('Não foi possível salvar no navegador. Suas escolhas serão mantidas nesta sessão.')
    }
}

function avisarPreferencia(texto) {
    const status = document.querySelector('#status-preferencias')
    const statusPainel = document.querySelector(dialogoDetalhe.open ? '#status-detalhe' : '#status-painel-escolhas')
    status.textContent = texto
    statusPainel.textContent = texto
    clearTimeout(avisarPreferencia.temporizador)
    avisarPreferencia.temporizador = setTimeout(() => { status.textContent = ''; statusPainel.textContent = '' }, 6000)
}

/* 05. Cards e renderização de produtos */

function criarCard(produto, emDetalhe = false, variacaoId = null) {

    if(!emDetalhe && !variacaoId && tamanhoAtual && tamanhoAtual !== 'consultar'){
        variacaoId = variacoesDoProduto(produto).find(opcao => opcao.tamanhos?.includes(tamanhoAtual))?.id || null
    }
    produto = produtoDaVariacao(produto, variacaoId)

    let card = document.createElement('article')
    const vitrineV3 = !emDetalhe && document.documentElement.hasAttribute('data-evelin-v3')
    card.className = vitrineV3 ? 'produto produto--vitrine' : 'produto'
    card.dataset.produto = identificarProduto(produto)
    if(produto.variacaoId) card.dataset.variacao = produto.variacaoId

    const disponivel = estaDisponivel(produto)
    card.classList.toggle('produto-indisponivel', !disponivel)
    card.classList.toggle('produto-entrega-rapida', temEntregaRapida(produto))
    const etiquetas = document.createElement('div')
    etiquetas.className = 'etiquetas-produto'
    const estados = []
    if(temEntregaRapida(produto)) estados.push(['etiqueta-entrega-rapida', 'ENTREGA RÁPIDA'])
    if(produto.novidade === true) estados.push(['etiqueta-novo', 'NOVO'])
    if(participaDaBlackFriday(produto)) estados.push(['etiqueta-black-friday', 'BLACK FRIDAY'])
    estados.forEach(([classe, texto]) => {
        const etiqueta = document.createElement('span')
        etiqueta.className = classe
        etiqueta.textContent = texto
        etiquetas.appendChild(etiqueta)
    })
    card.appendChild(etiquetas)

    let areaImagem = document.createElement('div')
    areaImagem.className = 'area-imagem-produto'

    let imagem = document.createElement('img')
    atribuirFoto(imagem, produto.imagem, emDetalhe ? larguraFotoDetalhe : larguraFotoCard)
    imagem.alt = produto.nome + (produto.corSelecionada ? ' — ' + produto.corSelecionada : '')

    areaImagem.appendChild(imagem)

    let nome = document.createElement('h3')
    if(vitrineV3){
        const link = document.createElement('a')
        link.className = 'link-peca-v3'
        link.textContent = produto.nome
        nome.append(link)
    } else nome.textContent = produto.nome

    let categoriaP = document.createElement('p')
    categoriaP.className = 'categoria-produto'
    categoriaP.textContent = produto.categoria

    let tamanhos = document.createElement('p')
    tamanhos.className = 'tamanhos-produto'

    if(produto.tamanhos === null){

        tamanhos.textContent =
            'Tamanhos: consultar'

    } else {

        tamanhos.textContent =
            `Tamanhos: ${produto.tamanhos.join(', ')}`
    }

    const preco = criarPreco(produto)

    let whatsapp = document.createElement('a')

    whatsapp.target = '_blank'
    whatsapp.rel = 'noopener noreferrer'

    whatsapp.className = 'botao-whatsapp'

    whatsapp.textContent =
        'Pedir pelo WhatsApp'

    let mensagem =
        criarMensagem(produto)

    let mensagemCodificada =
        encodeURIComponent(mensagem)

    whatsapp.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagemCodificada}`
    if(!disponivel){
        whatsapp.removeAttribute('href')
        whatsapp.setAttribute('aria-disabled', 'true')
        whatsapp.textContent = 'Pedido bloqueado'
    }

    const abrirDetalhe = document.createElement('button')
    abrirDetalhe.type = 'button'
    abrirDetalhe.className = 'abrir-detalhe'
    abrirDetalhe.dataset.acao = 'detalhe'
    abrirDetalhe.dataset.produto = card.dataset.produto
    abrirDetalhe.setAttribute('aria-label', 'Ver detalhes de ' + produto.nome)
    abrirDetalhe.appendChild(areaImagem)
    card.appendChild(abrirDetalhe)

    const titulo = document.createElement('div')
    titulo.className = 'titulo-produto'
    const favorito = document.createElement('button')
    favorito.type = 'button'
    favorito.className = 'favoritar-produto'
    favorito.dataset.acao = 'favorito'
    favorito.dataset.produto = card.dataset.produto
    atualizarBotaoFavorito(favorito, produto)
    titulo.append(nome, favorito)
    card.appendChild(titulo)

    card.appendChild(categoriaP)

    card.appendChild(preco)
    const variacoes = variacoesDoProduto(produto)
    if(emDetalhe && variacoes.length > 1){
        const cores = document.createElement('fieldset')
        cores.className = 'variacoes-produto'
        const legenda = document.createElement('legend')
        legenda.textContent = variacoes.some(opcao => opcao.subgrupoTecnico) ? 'Versão / Apresentação' : 'Cor / Estampa'
        cores.appendChild(legenda)
        variacoes.forEach(opcao => {
            const botao = document.createElement('button')
            botao.type = 'button'
            botao.dataset.acao = 'variacao'
            botao.dataset.variacao = opcao.id
            botao.setAttribute('aria-pressed', String(opcao.id === produto.variacaoId))
            if(opcao.imagem){
                const miniatura = document.createElement('img')
                atribuirFoto(miniatura, opcao.imagem, '64px')
                miniatura.alt = ''
                botao.appendChild(miniatura)
            }
            const texto = document.createElement('span')
            texto.textContent = opcao.nome
            botao.appendChild(texto)
            cores.appendChild(botao)
        })
        card.appendChild(cores)
    } else if(vitrineV3){
        card.appendChild(criarAmostras(produto, variacoes.length > 1 ? variacoes : []))
    } else if(!emDetalhe && variacoes.length > 1){
        const verCores = document.createElement('button')
        verCores.type = 'button'
        verCores.className = 'ver-variacoes'
        verCores.dataset.acao = 'detalhe'
        verCores.dataset.produto = card.dataset.produto
        verCores.textContent = 'Ver ' + variacoes.length + ' variações'
        card.appendChild(verCores)
    }

    card.appendChild(tamanhos)

    if(emDetalhe && typeof produto.descricao === 'string' && produto.descricao.trim()){
        const descricao = document.createElement('p')
        descricao.className = 'descricao-produto'
        descricao.textContent = produto.descricao
        card.appendChild(descricao)
    }


    const escolha = document.createElement('div')
    escolha.className = 'escolha-tamanho'
    const label = document.createElement('label')
    const seletor = document.createElement('select')
    seletor.id = 'tamanho-produto-' + (++sequenciaControles)
    label.htmlFor = seletor.id
    label.textContent = 'Tamanho para a sacola'
    seletor.className = 'tamanho-sacola'
    const consulta = produto.tamanhos === null
    seletor.add(new Option(consulta ? 'Consultar tamanho' : 'Escolha o tamanho', ''))
    seletor.disabled = consulta || !disponivel
    seletor.required = !consulta
    if(!consulta) produto.tamanhos.forEach(tamanho => seletor.add(new Option(tamanho, tamanho)))
    const adicionar = document.createElement('button')
    adicionar.type = 'button'
    adicionar.className = 'adicionar-sacola'
    adicionar.disabled = !disponivel
    adicionar.dataset.acao = 'adicionar-sacola'
    adicionar.textContent = 'Adicionar à sacola'
    adicionar.setAttribute('aria-label', 'Adicionar à sacola: ' + produto.nome)
    escolha.append(label, seletor)
    if(emDetalhe){
        const chips = document.createElement("div")
        chips.className = "chips-tamanho"
        chips.setAttribute("role", "group")
        chips.setAttribute("aria-label", "Escolher tamanho")
        escolha.appendChild(chips)
        const quantidade = document.createElement("div")
        quantidade.className = "quantidade-produto"
        quantidade.innerHTML = '<button type="button" data-quantidade="-1" aria-label="Diminuir quantidade">−</button><label>Quantidade <input type="number" min="1" max="99" value="1" aria-label="Quantidade da peça"></label><button type="button" data-quantidade="1" aria-label="Aumentar quantidade">+</button>'
        escolha.appendChild(quantidade)
    }
    escolha.appendChild(adicionar)
    card.appendChild(escolha)

    const acoes = document.createElement('div')
    acoes.className = 'acoes-secundarias'
    const compartilhar = document.createElement('button')
    compartilhar.type = 'button'
    compartilhar.dataset.acao = 'compartilhar'
    compartilhar.dataset.produto = card.dataset.produto
    compartilhar.textContent = 'Compartilhar'
    compartilhar.setAttribute('aria-label', 'Compartilhar ' + produto.nome)
    acoes.appendChild(whatsapp)
    acoes.appendChild(compartilhar)
    card.appendChild(acoes)

    if(emDetalhe) sincronizarChipsTamanho(card)
    sincronizarLinkDaPeca(card, produto)
    return card
}

function renderizarProdutos(area, lista) {
    area.querySelectorAll('[data-amostra]').forEach(img => amostrasVisiveis?.unobserve(img))
    area.replaceChildren()
    if(lista.length === 0){
        const mensagem = document.createElement('p')
        mensagem.className = 'mensagem-vazia'
        mensagem.textContent = 'Nenhum produto encontrado. Tente outro nome ou categoria.'
        const limpar = document.createElement('button')
        limpar.type = 'button'; limpar.textContent = 'Limpar filtros'; limpar.addEventListener('click', mostrarTodos)
        mensagem.appendChild(limpar)
        area.appendChild(mensagem)
        return
    }
    const fragmento = document.createDocumentFragment()
    lista.forEach(produto => fragmento.appendChild(criarCard(produto)))
    area.appendChild(fragmento)
}

/* 06. Catálogo, busca, categorias, filtros e ordenação */

function selecionarProdutos(categoria, textoBusca = '', somenteNovidades = false, tamanho = '', somenteBlackFriday = false, entrega = '', faixaPreco = '') {
    const termos = normalizarTexto(textoBusca).split(/\s+/).filter(Boolean)
    return produtos.filter(produto => {
        if(somenteNovidades && produto.novidade !== true) return false
        if(somenteBlackFriday && !participaDaBlackFriday(produto)) return false
        if(categoria && produto.categoria !== categoria) return false
        if(entrega === 'entrega-rapida' && !temEntregaRapida(produto)) return false
        if(entrega === 'sem-entrega-rapida' && temEntregaRapida(produto)) return false
        const preco = obterPrecos(produto)?.atual ?? null
        if(faixaPreco === 'consultar' && preco !== null) return false
        if(faixaPreco && faixaPreco !== 'consultar'){
            if(preco === null) return false
            if(faixaPreco === 'ate-200' && preco > 20000) return false
            if(faixaPreco === '200-400' && (preco <= 20000 || preco > 40000)) return false
            if(faixaPreco === 'acima-400' && preco <= 40000) return false
        }
        if(tamanho === 'consultar'){
            if(variacoesDoProduto(produto).length ? !produto.variacoes.some(opcao => opcao.tamanhos === null) : produto.tamanhos !== null) return false
        } else if(tamanho && !tamanhosDoModelo(produto).includes(tamanho)) return false
        const palavras = normalizarTexto(produto.nome + ' ' + produto.categoria).split(/\s+/)
        return termos.every(termo => palavras.some(palavra => palavra.startsWith(termo)))
    })
}

function ordenarProdutos(lista, ordem = ordemAtual) {
    if(ordem === 'original') return lista
    return [...lista].sort((a, b) => {
        if(ordem === 'preco-menor' || ordem === 'preco-maior'){
            const pa = obterPrecos(a)?.atual ?? null, pb = obterPrecos(b)?.atual ?? null
            // Consultar preço sempre vem depois das peças com preço, nas duas ordens.
            if(pa === null || pb === null) return pa === pb ? a.nome.localeCompare(b.nome, 'pt-BR') : pa === null ? 1 : -1
            return (ordem === 'preco-menor' ? pa - pb : pb - pa) || a.nome.localeCompare(b.nome, 'pt-BR')
        }
        return (ordem === 'za' ? -1 : 1) * a.nome.localeCompare(b.nome, 'pt-BR')
    })
}

function atualizarFiltrosCatalogo() {
    const entregaRapida = produtos.filter(temEntregaRapida).length
    campoEntrega.options[0].textContent = `Todos os produtos (${produtos.length})`
    campoEntrega.options[1].textContent = `Entrega rápida (${entregaRapida})`
    campoEntrega.options[2].textContent = `Outros produtos (${produtos.length - entregaRapida})`
    const semCategoria = selecionarProdutos(undefined, textoBuscaAtual, somenteNovidadesAtual, tamanhoAtual, somenteBlackFridayAtual, entregaAtual, faixaPrecoAtual)
    const contagem = new Map()
    for(const p of semCategoria) contagem.set(p.categoria, (contagem.get(p.categoria) ?? 0) + 1)
    document.querySelectorAll('#filtros-categorias button').forEach(botao => {
        const categoria = botao.dataset.categoria
        const total = categoria ? contagem.get(categoria) ?? 0 : semCategoria.length
        botao.textContent = `${categoria || 'Todas'} (${total})`
    })
    const area = document.querySelector('#filtros-ativos')
    area.replaceChildren()
    const filtros = [
        ['categoria', categoriaAtual], ['busca', textoBuscaAtual && 'Busca: ' + textoBuscaAtual],
        ['tamanho', tamanhoAtual && 'Tamanho: ' + (tamanhoAtual === 'consultar' ? 'Consultar' : tamanhoAtual)],
        ['entrega', entregaAtual && (entregaAtual === 'entrega-rapida' ? 'Entrega rápida' : 'Outros produtos')],
        ['preco', faixaPrecoAtual && campoPreco.selectedOptions[0].textContent],
        ['novidades', somenteNovidadesAtual && 'Novidades'], ['black-friday', somenteBlackFridayAtual && 'Black Friday']
    ]
    filtros.filter(([,rotulo]) => rotulo).forEach(([tipo, rotulo]) => {
        const botao = document.createElement('button')
        botao.type = 'button'
        botao.dataset.removerFiltro = tipo
        botao.textContent = rotulo + ' ×'
        botao.setAttribute('aria-label', 'Remover filtro: ' + rotulo)
        area.appendChild(botao)
    })
    area.hidden = area.childElementCount === 0
    const base = selecionarProdutos(categoriaAtual, textoBuscaAtual, false, tamanhoAtual, false, entregaAtual, faixaPrecoAtual)
    document.querySelector('#contagem-novidades').textContent = `Novidades (${base.filter(p => p.novidade && (!somenteBlackFridayAtual || participaDaBlackFriday(p))).length})`
    document.querySelector('#contagem-black-friday').textContent = `Black Friday · 15% OFF (${base.filter(p => participaDaBlackFriday(p) && (!somenteNovidadesAtual || p.novidade)).length})`
}

function atualizarQuantidade(quantidade) {
    document.querySelector('#quantidade-produtos').textContent =
        quantidade === 1 ? '1 produto encontrado' : `${quantidade} produtos encontrados`
}

function mostrarProdutos(reiniciar = true) {
    if(reiniciar) limiteVisivel = produtosPorLote
    const lista = ordenarProdutos(selecionarProdutos(categoriaAtual, textoBuscaAtual, somenteNovidadesAtual, tamanhoAtual, somenteBlackFridayAtual, entregaAtual, faixaPrecoAtual))
    const area = document.querySelector('#produtos-catalogo')
    const exibidos = lista.slice(0, limiteVisivel)
    if(reiniciar){
        renderizarProdutos(area, exibidos)
    } else {
        const inicio = area.querySelectorAll('.produto').length
        const fragmento = document.createDocumentFragment()
        exibidos.slice(inicio).forEach(produto => fragmento.appendChild(criarCard(produto)))
        area.appendChild(fragmento)
    }
    atualizarQuantidade(lista.length)
    atualizarFiltrosCatalogo()
    document.querySelector('#quantidade-exibida').textContent =
        `${exibidos.length} ${exibidos.length === 1 ? 'produto exibido' : 'produtos exibidos'}`
    document.querySelector('#ver-mais-produtos').hidden = exibidos.length >= lista.length
    document.querySelectorAll('[data-categoria]').forEach(botao => {
        const ativo = (botao.dataset.categoria || undefined) === categoriaAtual
        botao.classList.toggle('ativa', ativo)
        botao.setAttribute('aria-pressed', String(ativo))
    })
    return lista.length
}

function abrirCatalogo(rolar = true) {
    const estavaFechado = painelCatalogo.hidden
    painelCatalogo.hidden = false
    botaoAbrirCatalogo.hidden = true
    botaoAbrirCatalogo.setAttribute('aria-expanded', 'true')
    const total = mostrarProdutos()
    if(estavaFechado)globalThis.evelinEvento?.('view_item_list',{item_count:total,category:categoriaAtual})
    if(rolar) document.querySelector('#catalogo').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
}

function mostrarTodos() {
    categoriaAtual = undefined
    textoBuscaAtual = ''
    tamanhoAtual = ''
    ordemAtual = 'original'
    somenteNovidadesAtual = false
    somenteBlackFridayAtual = false
    entregaAtual = ''
    faixaPrecoAtual = ''
    campoEntrega.value = ''
    campoPreco.value = ''
    document.querySelector('#filtro-novidades').checked = false
    document.querySelector('#filtro-black-friday').checked = false
    campoBusca.value = ''
    campoTamanho.value = ''
    campoOrdem.value = 'original'
    campoOrdemPreco.value = ''
    abrirCatalogo()
}

function clicar(categoria) {
    categoriaAtual = categoria
    globalThis.evelinEvento?.('select_category',{category:categoria || 'Todas'})
    abrirCatalogo()
}

function criarBotaoFiltro(categoria, titulo) {
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.dataset.categoria = categoria || ''
    botao.textContent = titulo
    botao.setAttribute('aria-pressed', String(!categoria))
    botao.addEventListener('click', () => clicar(categoria))
    return botao
}

function criarCategorias() {
    const filtros = document.querySelector('#filtros-categorias')
    filtros.appendChild(criarBotaoFiltro(undefined, 'Todas'))
    const area = document.querySelector('.categorias')
    // Peça que ilustra cada categoria: a foto é sempre a que o catálogo mostra hoje.
    const capasAtuais = {
        Vestidos: 'vestido-mariana',
        Blusas: 'blusa-jessica',
        Saias: 'saia-andreia'
    }
    const colecoes = new Map()
    const vitrine = Boolean(document.querySelector('#inicio'))
    if(vitrine){
        for(const produto of produtos){
            const colecao = colecoes.get(produto.categoria)
            if(colecao) colecao.push(produto)
            else colecoes.set(produto.categoria, [produto])
        }
    }
    categoriasDisponiveis.forEach(categoria => {
        filtros.appendChild(criarBotaoFiltro(categoria, categoria))
        if(!vitrine) return
        const colecao = colecoes.get(categoria)
        const botao = criarBotaoFiltro(categoria, '')
        botao.className = 'categoria'
        const foto = document.createElement('img')
        foto.className = 'foto-categoria'
        foto.alt = ''
        atribuirFoto(foto, (colecao.find(produto => produto.slug === capasAtuais[categoria]) || colecao[0]).imagem, '(max-width: 480px) 48vw, (max-width: 768px) 24vw, 175px')
        botao.appendChild(foto)
        const overlay = document.createElement('span')
        overlay.className = 'categoria-overlay'
        const titulo = document.createElement('span')
        titulo.className = 'categoria-titulo'
        titulo.textContent = categoria
        const quantidade = document.createElement('span')
        quantidade.textContent = `${colecao.length} ${colecao.length === 1 ? 'peça' : 'peças'}`
        overlay.append(titulo, quantidade)
        botao.appendChild(overlay)
        area.appendChild(botao)
    })
}

/* 07. Favoritos e contadores das escolhas */

function validarFavoritos(dados) {
    return new Set(dados.filter(id => typeof id === 'string').map(resolverProdutoId).filter(id => produtosPorId.has(id)))
}

function atualizarBotaoFavorito(botao, produto) {
    const marcado = favoritos.has(identificarProduto(produto))
    botao.textContent = marcado ? '♥' : '♡'
    botao.setAttribute('aria-pressed', String(marcado))
    botao.setAttribute('aria-label', (marcado ? 'Remover ' : 'Adicionar ') + produto.nome + (marcado ? ' dos favoritos' : ' aos favoritos'))
}

function atualizarContadoresEscolhas() {
    const quantidadeSacola = sacola.reduce((total, item) => total + item.quantidade, 0)
    document.querySelector('#contador-favoritos').textContent = favoritos.size
    document.querySelector('#contador-sacola').textContent = quantidadeSacola
    document.querySelector('#abrir-favoritos').setAttribute('aria-label', 'Abrir favoritos: ' + favoritos.size + (favoritos.size === 1 ? ' peça salva' : ' peças salvas'))
    document.querySelector('#abrir-sacola').setAttribute('aria-label', 'Abrir sacola de orçamento: ' + quantidadeSacola + (quantidadeSacola === 1 ? ' peça' : ' peças'))
    document.querySelectorAll('[data-acao="favorito"]').forEach(botao => {
        const produto = produtosPorId.get(botao.dataset.produto)
        if(produto) atualizarBotaoFavorito(botao, produto)
    })
}

/* 08. Sacola e painel compartilhado das escolhas */

function validarSacola(dados) {
    const validos = []
    dados.forEach(item => {
        if(!item || typeof item !== 'object' || Array.isArray(item)) return
        const alias = consolidadosPorId.get(item.id)
        const id = resolverProdutoId(item.id)
        const base = produtosPorId.get(id)
        if(!base || !Number.isSafeInteger(item.quantidade) || item.quantidade < 1) return
        const variacaoId = alias?.variacaoId || item.variacaoId
        if(variacaoId && !variacoesDoProduto(base).some(opcao => opcao.id === variacaoId)) return
        const produto = produtoDaVariacao(base, variacaoId)
        const valido = tamanhoValido(produto, item.tamanho)
        // Uma grade antiga não vira disponibilidade atual: manter a peça como consulta.
        if(!valido && !produto.variacaoId) return
        const tamanho = valido ? item.tamanho : null
        const consulta = !valido || item.consultarTamanho === true
        const entrada = {id, tamanho, quantidade: item.quantidade, ...dadosDaCor(produto),
            ...(consulta ? {consultarTamanho: true} : {})}
        const anterior = validos.find(outra => outra.id === id && outra.tamanho === tamanho && outra.variacaoId === entrada.variacaoId)
        if(anterior){
            const total = anterior.quantidade + item.quantidade
            if(Number.isSafeInteger(total)) anterior.quantidade = total
        } else validos.push(entrada)
    })
    return validos
}

function botaoItem(texto, acao, indice, label) {
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.textContent = texto
    botao.dataset.acao = acao
    botao.dataset.item = indice
    botao.setAttribute('aria-label', label)
    return botao
}

function estadoVazioEscolhas(texto) {
    const mensagem = document.createElement('p')
    mensagem.className = 'mensagem-vazia'
    mensagem.textContent = texto
    return mensagem
}

function renderizarEscolhas() {
    const area = document.querySelector('#conteudo-escolhas')
    const ativo = document.activeElement
    const acaoAnterior = ativo?.dataset.acao
    const indiceAnterior = ativo?.dataset.item
    const produtoAnterior = ativo?.dataset.produto
    const estavaNoConteudo = area.contains(ativo)
    area.querySelectorAll('[data-amostra]').forEach(img => amostrasVisiveis?.unobserve(img))
    area.replaceChildren()
    const orcamento = document.querySelector('#whatsapp-sacola')
    orcamento.hidden = painelEscolhas !== 'sacola' || sacola.length === 0
    orcamento.removeAttribute('href')
    if(painelEscolhas === 'favoritos'){
        area.className = 'produtos favoritos-produtos'
        const lista = produtos.filter(produto => favoritos.has(identificarProduto(produto)))
        if(lista.length) lista.forEach(produto => area.appendChild(criarCard(produto)))
        else area.appendChild(estadoVazioEscolhas('Você ainda não salvou nenhuma peça.'))
    } else {
        area.className = 'itens-sacola'
        if(sacola.length === 0) area.appendChild(estadoVazioEscolhas('Sua sacola está vazia. Escolha um tamanho e adicione suas peças favoritas para consultar um orçamento.'))
        sacola.forEach((item, indice) => {
            const produto = produtoDoItem(item)
            const linha = document.createElement('article')
            linha.className = 'item-sacola'
            const imagem = document.createElement('img')
            atribuirFoto(imagem, produto.imagem, '96px')
            imagem.alt = produto.nome + (item.cor ? ' — ' + item.cor : '')
            const detalhes = document.createElement('div')
            const nome = document.createElement('h3')
            nome.textContent = produto.nome
            const descricao = document.createElement('p')
            descricao.textContent = produto.categoria + (item.cor ? ' · Cor: ' + item.cor : '') + ' · ' + (item.tamanho === null ? 'Tamanho a consultar' : 'Tamanho ' + item.tamanho)
            const disponivel = estaDisponivel(produto)
            const valores = obterPrecos(produto)
            const subtotal = document.createElement('p')
            subtotal.className = 'subtotal-sacola'
            subtotal.textContent = !disponivel ? 'Remova esta peça da sacola para continuar o pedido.' : valores
                ? (valores.promocional !== null ? 'Black Friday · ' : '') + moeda(valores.atual) + ' cada · Subtotal: ' + moeda(valores.atual * item.quantidade)
                : 'Consultar preço'
            const quantidade = document.createElement('div')
            quantidade.className = 'quantidade-sacola'
            const menos = botaoItem('−', 'diminuir', indice, 'Diminuir quantidade de ' + produto.nome)
            menos.disabled = item.quantidade === 1 || !disponivel
            const valor = document.createElement('span')
            valor.textContent = 'Quantidade: ' + item.quantidade
            const mais = botaoItem('+', 'aumentar', indice, 'Aumentar quantidade de ' + produto.nome)
            mais.disabled = !disponivel
            quantidade.append(menos, valor, mais)
            detalhes.append(nome, descricao, criarPreco(produto), subtotal, quantidade, botaoItem('Remover', 'remover-item', indice, 'Remover ' + produto.nome + ' da sacola'))
            linha.append(imagem, detalhes)
            area.appendChild(linha)
        })
        if(sacola.length){
            const resumo = resumirSacola()
            const total = document.createElement('p')
            total.className = 'total-sacola'
            const titulo = document.createElement('span')
            titulo.textContent = resumo.consultar || resumo.indisponiveis ? 'Subtotal das peças com preço confirmado:' : 'Total das peças:'
            const valor = document.createElement('strong')
            valor.textContent = moeda(resumo.total)
            total.append(titulo, ' ', valor)
            if(resumo.consultar || resumo.indisponiveis){
                const observacao = document.createElement('small')
                if(resumo.consultar) observacao.textContent = resumo.consultar + ' peça(s) com preço a consultar, não incluídas no subtotal.'
                if(resumo.indisponiveis) observacao.textContent += ' Remova as peças fora de venda para solicitar o orçamento.'
                total.append(' ', observacao)
            }
            area.appendChild(total)
            // Não permite enviar uma sacola com peças explicitamente indisponíveis.
            if(resumo.indisponiveis === 0) orcamento.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagemSacola())
            orcamento.hidden = resumo.indisponiveis > 0
        }
    }
    if(estavaNoConteudo){
        const equivalente = [...area.querySelectorAll('button')].find(botao => botao.dataset.acao === acaoAnterior && (produtoAnterior ? botao.dataset.produto === produtoAnterior : botao.dataset.item === indiceAnterior) && !botao.disabled)
        ;(equivalente || area.querySelector('button:not(:disabled)') || document.querySelector('#fechar-escolhas')).focus({preventScroll: true})
    }
}

function abrirEscolhas(painel) {
    painelEscolhas = painel
    focoAnterior = document.activeElement
    dialogoEscolhas.classList.toggle('painel-favoritos', painel === 'favoritos')
    document.querySelector('#titulo-escolhas').textContent = painel === 'favoritos' ? 'Seus favoritos' : 'Sua sacola de orçamento'
    document.querySelector('#descricao-escolhas').textContent = painel === 'favoritos' ? 'Guarde as peças que você ama e escolha quais levar para a sacola.' : 'Selecione suas peças para consultar valores e disponibilidade. Adicionar à sacola não conclui uma compra.'
    renderizarEscolhas()
    if(!dialogoEscolhas.open) dialogoEscolhas.showModal()
    if(painel === 'sacola')globalThis.evelinEvento?.('view_cart',{item_count:sacola.length})
    document.querySelector('#fechar-escolhas').focus()
}

/* 09. Vistos recentemente */

function validarRecentes(dados) {
    return [...new Set(dados.filter(id => typeof id === 'string').map(resolverProdutoId).filter(id => produtosPorId.has(id)))].slice(0, limiteRecentes)
}

function registrarRecente(id) {
    if(!produtosPorId.has(id)) return
    const lista = [id, ...recentes.filter(anterior => anterior !== id)].slice(0, limiteRecentes)
    if(JSON.stringify(lista) === JSON.stringify(recentes)) return
    recentes = lista
    salvarPreferencia('evelinRecentes', recentes)
    renderizarRecentes()
}

function renderizarRecentes() {
    const area = document.querySelector('#produtos-recentes')
    const ativo = document.activeElement
    const card = ativo?.closest('#produtos-recentes .produto')
    const id = card?.dataset.produto
    const acao = ativo?.dataset.acao
    const tamanho = card?.querySelector('.tamanho-sacola')?.value
    const seletorAtivo = ativo?.classList.contains('tamanho-sacola')
    const whatsappAtivo = ativo?.matches('.botao-whatsapp')
    area.replaceChildren(...recentes.map(id => criarCard(produtosPorId.get(id))))
    document.querySelector('#recentes').hidden = recentes.length === 0
    if(card){
        const novo = [...area.children].find(card => card.dataset.produto === id)
        if(novo){
            const seletor = novo.querySelector('.tamanho-sacola')
            if(seletor) seletor.value = tamanho
            const controle = seletorAtivo ? novo.querySelector('.tamanho-sacola') : whatsappAtivo ? novo.querySelector('.botao-whatsapp') : [...novo.querySelectorAll('[data-acao]')].find(botao => botao.dataset.acao === acao)
            controle?.focus({preventScroll:true})
        }
    }
}

/* 10. Detalhe do produto */

function abrirDetalheProduto(id, variacaoId = null) {
    const alias = consolidadosPorId.get(id)
    id = resolverProdutoId(id)
    const produto = produtosPorId.get(id)
    if(!produto) return
    if(!dialogoDetalhe.open) focoDetalhe = document.activeElement
    document.querySelector('#titulo-detalhe').textContent = produto.nome
    document.querySelector('#conteudo-detalhe').replaceChildren(criarCard(produto, true, alias?.variacaoId || variacaoId))
    document.querySelector('#conteudo-detalhe .abrir-detalhe').disabled = true
    document.querySelector('#status-detalhe').textContent = ''
    document.querySelector('#relacionados').hidden = false
    renderizarRelacionados(produto)
    if(!dialogoDetalhe.open) dialogoDetalhe.showModal()
    document.querySelector('#fechar-detalhe').focus()
    registrarRecente(id)
    globalThis.evelinEvento?.('view_item',{item_id:produto.slug})
}

function selecionarRelacionados(produto, limite = 3) {
    const proximas = {
        Vestidos: ['Conjuntos', 'Saias'], Blusas: ['Camisas', 'Blazers', 'Saias'],
        Saias: ['Blusas', 'Camisas'], Conjuntos: ['Vestidos', 'Blazers'],
        Camisas: ['Blusas', 'Blazers'], Blazers: ['Camisas', 'Conjuntos'], Outros: ['Blusas', 'Vestidos']
    }
    const prioridadeCategoria = p => p.categoria === produto.categoria ? 0 : proximas[produto.categoria]?.includes(p.categoria) ? 1 : 2
    return produtos.filter(p => identificarProduto(p) !== identificarProduto(produto))
        .sort((a,b) => prioridadeCategoria(a) - prioridadeCategoria(b) || Number(temEntregaRapida(b)) - Number(temEntregaRapida(a))).slice(0, limite)
}

function renderizarRelacionados(produto) {
    const area = document.querySelector('#produtos-relacionados')
    area.replaceChildren()
    selecionarRelacionados(produto).forEach(p => {
        const botao = document.createElement('button')
        botao.type = 'button'
        botao.className = 'produto-relacionado'
        botao.dataset.acao = 'detalhe'
        botao.dataset.produto = identificarProduto(p)
        botao.setAttribute('aria-label', 'Ver detalhes de ' + p.nome + (temEntregaRapida(p) ? ', entrega rápida' : ''))
        const imagem = document.createElement('img')
        atribuirFoto(imagem, p.imagem, '144px')
        imagem.alt = p.nome
        const nome = document.createElement('span')
        nome.textContent = p.nome
        botao.append(imagem, nome)
        if(temEntregaRapida(p)){
            const entrega = document.createElement('small')
            entrega.textContent = 'ENTREGA RÁPIDA'
            botao.appendChild(entrega)
        }
        area.appendChild(botao)
    })
}

/* 11. Compartilhamento e links públicos */

function slugProduto(produto) {
    if(typeof produto.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(produto.slug)) return produto.slug
    const base = normalizarTexto(produto.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const iguais = produtos.filter(p => normalizarTexto(p.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === base)
    const variante = iguais.indexOf(produto)
    // Manter o primeiro link; variantes confirmadas têm link próprio, sem expor códigos internos.
    return variante > 0 ? base + '-' + (variante + 1) : base
}

function mostrarProdutoArquivado(slug) {
    if(!produtosArquivados.some(produto => produto.slug === slug)) return false
    focoDetalhe = botaoAbrirCatalogo
    document.querySelector('#titulo-detalhe').textContent = 'Produto fora do catálogo'
    document.querySelector('#status-detalhe').textContent = ''
    const mensagem = document.createElement('p')
    mensagem.textContent = 'Este produto não está mais disponível no catálogo.'
    const voltar = document.createElement('button')
    voltar.type = 'button'
    voltar.className = 'botao-principal'
    voltar.textContent = 'Voltar ao catálogo'
    voltar.addEventListener('click', () => {
        dialogoDetalhe.close()
        const url = new URL(location.href)
        url.searchParams.delete('produto')
        url.hash = 'catalogo'
        history.replaceState(null, '', url)
        mostrarTodos()
        campoBusca.focus()
    })
    document.querySelector('#conteudo-detalhe').replaceChildren(mensagem, voltar)
    document.querySelector('#produtos-relacionados').replaceChildren()
    document.querySelector('#relacionados').hidden = true
    if(!dialogoDetalhe.open) dialogoDetalhe.showModal()
    document.querySelector('#fechar-detalhe').focus()
    return true
}

function linkProduto(produto) {
    if(typeof document!=='undefined' && document.documentElement.hasAttribute('data-evelin-v3')){
        const url=new URL('/produto/'+slugProduto(produto)+'/',location.origin)
        if(produto.variacaoId)url.searchParams.set('variacao',produto.variacaoId)
        return url.href
    }
    const url = new URL(location.href)
    url.search = ''
    url.hash = ''
    url.searchParams.set('produto', slugProduto(produto))
    return url.href
}

async function compartilharProduto(id, variacaoId) {
    const base = produtosPorId.get(id)
    if(!base) return
    const produto = variacaoId ? produtoDaVariacao(base, variacaoId) : base
    registrarRecente(id)
    globalThis.evelinEvento?.('share_product',{item_id:produto.slug})
    const dados = {title:'Evelin Boutique Delivery', text:'Olha esta peça da Evelin Boutique Delivery: ' + produto.nome, url:linkProduto(produto)}
    if(typeof navigator.share === 'function'){
        try { await navigator.share(dados); return }
        catch(erro){ if(erro.name === 'AbortError') return }
    }
    const mensagem = dados.text + '\n' + dados.url
    try {
        if(!navigator.clipboard?.writeText) throw new Error('Cópia indisponível')
        await navigator.clipboard.writeText(mensagem)
        avisarPreferencia('Link da peça copiado. Você pode enviá-lo para quem quiser.')
    } catch {
        window.prompt('Copie esta mensagem para compartilhar a peça:', mensagem)
    }
}

/* 12. Mensagens do WhatsApp */

function criarMensagem(produto, tamanho = null, quantidade = 1) {

    produto = produtoDaVariacao(produto, produto?.variacaoId)
    if(!estaDisponivel(produto)) return ''

    let mensagem =
        `Olá! Tenho interesse no ${produto.nome}.`

    if(produto.tamanhos === null){

        mensagem +=
            ` Gostaria de consultar os tamanhos disponíveis.`

    } else {

        mensagem +=
            ` Vi que os tamanhos disponíveis são ${produto.tamanhos.join(', ')}.`
    }

    const valores = obterPrecos(produto)
    if(!valores){

        mensagem +=
            ` Também gostaria de consultar o preço e a disponibilidade.`

    } else {

        mensagem +=
            ` O valor ${valores.promocional !== null ? 'Black Friday (15% OFF)' : 'informado'} é ${moeda(valores.atual)}. Gostaria de consultar a disponibilidade.`
    }

    if(Number.isSafeInteger(quantidade) && quantidade > 1 && quantidade <= 99) mensagem += '\nQuantidade: ' + quantidade
    if(produto.corSelecionada) mensagem += '\nCor: ' + produto.corSelecionada
    if(tamanho && tamanhoValido(produto, tamanho)) mensagem += '\nTamanho escolhido: ' + tamanho
    if(produto.variantGroup || produto.variacaoId) mensagem += '\nProduto escolhido: ' + linkProduto(produto)
    return mensagem
}

function criarMensagemSacola(itens = sacola) {
    if(resumirSacola(itens).indisponiveis > 0) return ''
    const linhas = itens.map(item => {
        const produto = produtoDoItem(item)
        const valores = obterPrecos(produto)
        const preco = valores ? `${valores.promocional !== null ? 'Black Friday: ' : ''}${moeda(valores.atual)} cada; subtotal ${moeda(valores.atual * item.quantidade)}` : 'Consultar preço'
        const identificacao = produto.variantGroup || produto.variacaoId ? '\nProduto escolhido: ' + linkProduto(produto) : ''
        const cor = produto.corSelecionada ? '\nCor: ' + produto.corSelecionada : ''
        return `${item.quantidade}x ${produto.nome} — ${item.tamanho === null ? 'tamanho a consultar' : 'tamanho ' + item.tamanho} — ${preco}` + cor + identificacao
    })
    const resumo = resumirSacola(itens)
    const total = (resumo.consultar ? 'Subtotal das peças com preço confirmado: ' : 'Total das peças: ') + moeda(resumo.total)
    const consulta = resumo.consultar ? '\nHá peças com preço a consultar, não incluídas no subtotal.' : ''
    return 'Olá! Tenho interesse nestas peças da Evelin Boutique Delivery:\n\n' + linhas.join('\n') + '\n\n' + total + consulta + '\nGostaria de confirmar os valores e a disponibilidade dessas peças.'
}

/* 13. Eventos — registrados uma única vez */

let temporizadorBusca
campoBusca.addEventListener('input', () => {
    textoBuscaAtual = campoBusca.value
    const total = mostrarProdutos()
    clearTimeout(temporizadorBusca)
    const consulta = textoBuscaAtual
    if(consulta.trim())temporizadorBusca=setTimeout(()=>{
        if(textoBuscaAtual === consulta)globalThis.evelinEvento?.('search',{result_count:total})
    },400)
})
campoOrdem.addEventListener('change', () => {
    ordemAtual = campoOrdem.value
    campoOrdemPreco.value = ''
    mostrarProdutos()
})
campoOrdemPreco.addEventListener('change', () => {
    ordemAtual = campoOrdemPreco.value || 'original'
    campoOrdem.value = 'original'
    mostrarProdutos()
})
campoTamanho.addEventListener('change', () => {
    tamanhoAtual = campoTamanho.value
    mostrarProdutos()
})
campoEntrega.addEventListener('change', () => {
    entregaAtual = campoEntrega.value
    mostrarProdutos()
})
campoPreco.addEventListener('change', () => {
    faixaPrecoAtual = campoPreco.value
    mostrarProdutos()
})
document.querySelector('#filtros-ativos').addEventListener('click', evento => {
    const botao = evento.target.closest('[data-remover-filtro]')
    if(!botao) return
    const tipo = botao.dataset.removerFiltro
    if(tipo === 'categoria') categoriaAtual = undefined
    if(tipo === 'busca') textoBuscaAtual = campoBusca.value = ''
    if(tipo === 'tamanho') tamanhoAtual = campoTamanho.value = ''
    if(tipo === 'entrega') entregaAtual = campoEntrega.value = ''
    if(tipo === 'preco') faixaPrecoAtual = campoPreco.value = ''
    if(tipo === 'novidades') somenteNovidadesAtual = document.querySelector('#filtro-novidades').checked = false
    if(tipo === 'black-friday') somenteBlackFridayAtual = document.querySelector('#filtro-black-friday').checked = false
    mostrarProdutos()
    document.querySelector('#filtros-ativos button')?.focus()
    if(document.querySelector('#filtros-ativos').hidden) document.querySelector('#limpar-filtros').focus()
})
document.querySelector('#filtro-novidades').addEventListener('change', evento => {
    somenteNovidadesAtual = evento.target.checked
    mostrarProdutos()
})
const filtroBlackFriday = document.querySelector('#filtro-black-friday')
filtroBlackFriday.disabled = !campanhaBlackFriday.ativa
filtroBlackFriday.closest('label').hidden = !campanhaBlackFriday.ativa
filtroBlackFriday.addEventListener('change', evento => {
    somenteBlackFridayAtual = campanhaBlackFriday.ativa && evento.target.checked
    evento.target.checked = somenteBlackFridayAtual
    mostrarProdutos()
})
botaoAbrirCatalogo.addEventListener('click', mostrarTodos)
document.querySelector('#ver-catalogo').addEventListener('click', mostrarTodos)
document.querySelector('#limpar-filtros').addEventListener('click', mostrarTodos)
document.querySelector('#ver-mais-produtos').addEventListener('click', () => {
    limiteVisivel += produtosPorLote
    mostrarProdutos(false)
})

document.querySelectorAll('a[href="#catalogo"]').forEach(link => {
    link.addEventListener('click', () => abrirCatalogo(false))
})

document.querySelector('#abrir-favoritos').addEventListener('click', () => abrirEscolhas('favoritos'))
document.querySelector('#abrir-sacola').addEventListener('click', () => abrirEscolhas('sacola'))
document.querySelector('#fechar-escolhas').addEventListener('click', () => dialogoEscolhas.close())
document.querySelector('#whatsapp-sacola').addEventListener('click', evento => {
    if(resumirSacola().indisponiveis === 0){
        if(evento.currentTarget.hasAttribute('href'))globalThis.evelinEvento?.('whatsapp_click',{channel:'cart'})
        return
    }
    evento.preventDefault()
    renderizarEscolhas()
    avisarPreferencia('Remova as peças fora de venda para solicitar o orçamento.')
})
dialogoEscolhas.addEventListener('close', () => {
    painelEscolhas = ''
    focoAnterior?.focus({preventScroll: true})
})
// Uma delegação atende também os cards acrescentados pela paginação e os favoritos.
document.addEventListener('click', evento => {
    const link = evento.target.closest('.produto .botao-whatsapp')
    if(link){
        const card = link.closest('.produto')
        const id = card.dataset.produto
        const produto = produtoDaVariacao(produtosPorId.get(id), card.dataset.variacao)
        if(!produto || !estaDisponivel(produto) || link.getAttribute('aria-disabled') === 'true'){ evento.preventDefault(); return }
        link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagem(produto, card.querySelector('.tamanho-sacola')?.value || null, Number(card.querySelector('.quantidade-produto input')?.value || 1)))
        globalThis.evelinEvento?.('whatsapp_click',{channel:'product',item_id:produto.slug})
        // Atualizar a faixa após a ação padrão do link, sem interromper o WhatsApp.
        setTimeout(() => registrarRecente(id), 0)
    } else if(evento.target.closest('a[href^="https://wa.me/"]:not(#whatsapp-sacola)')){
        globalThis.evelinEvento?.('whatsapp_click',{channel:'contact'})
    }
    const botao = evento.target.closest('button[data-acao]')
    if(!botao || botao.disabled) return
    const acao = botao.dataset.acao
    if(acao === 'detalhe'){
        const produto=produtosPorId.get(botao.dataset.produto)
        if(produto)globalThis.evelinEvento?.('select_item',{item_id:produto.slug})
        abrirDetalheProduto(botao.dataset.produto, botao.closest('.produto--vitrine')?.dataset.variacao)
        return
    } else if(acao === 'variacao'){
        atualizarVariacaoDoCard(botao.closest('.produto'), botao.dataset.variacao)
        return
    } else if(acao === 'compartilhar'){
        compartilharProduto(botao.dataset.produto,botao.closest('.produto')?.dataset.variacao)
        return
    } else if(acao === 'favorito'){
        const id = botao.dataset.produto
        if(!produtosPorId.has(id)) return
        if(favoritos.has(id)) favoritos.delete(id)
        else favoritos.add(id)
        salvarPreferencia('evelinFavoritos', [...favoritos])
        atualizarContadoresEscolhas()
        if(dialogoEscolhas.open && painelEscolhas === 'favoritos') renderizarEscolhas()
        registrarRecente(id)
    } else if(acao === 'adicionar-sacola'){
        const card = botao.closest('.produto')
        const id = card.dataset.produto
        const produto = produtoDaVariacao(produtosPorId.get(id), card.dataset.variacao)
        if(!estaDisponivel(produto)) return
        const seletor = card.querySelector('.tamanho-sacola')
        const tamanho = produto.tamanhos === null ? null : seletor.value
        if(!tamanhoValido(produto, tamanho)){
            seletor.reportValidity()
            seletor.focus()
            avisarPreferencia('Escolha um tamanho para adicionar esta peça à sacola.')
            return
        }
        const quantidade = Number(card.querySelector(".quantidade-produto input")?.value || 1)
        if(!Number.isSafeInteger(quantidade) || quantidade < 1 || quantidade > 99){
            card.querySelector('.quantidade-produto input')?.focus()
            avisarPreferencia('Escolha uma quantidade inteira de 1 a 99.')
            return
        }
        const item = sacola.find(entrada => entrada.id === id && entrada.tamanho === tamanho && entrada.variacaoId === produto.variacaoId)
        if(item){
            if(!Number.isSafeInteger(item.quantidade + quantidade)) return
            item.quantidade += quantidade
        } else sacola.push({id, tamanho, quantidade, ...dadosDaCor(produto)})
        salvarPreferencia('evelinSacola', sacola)
        atualizarContadoresEscolhas()
        globalThis.evelinEvento?.('add_to_cart',{item_id:produto.slug,quantity:quantidade})
        if(armazenamentoDisponivel) avisarPreferencia('Peça adicionada à sacola: ' + produto.nome + '.')
    } else if(['aumentar', 'diminuir', 'remover-item'].includes(acao)){
        const indice = Number(botao.dataset.item)
        if(!Number.isInteger(indice) || !sacola[indice]) return
        if(acao !== 'remover-item' && !estaDisponivel(produtosPorId.get(sacola[indice].id))) return
        if(acao === 'remover-item'){
            const [removido]=sacola.splice(indice, 1)
            globalThis.evelinEvento?.('remove_from_cart',{item_id:produtosPorId.get(removido.id).slug,quantity:removido.quantidade})
        }
        else if(acao === 'aumentar' && Number.isSafeInteger(sacola[indice].quantidade + 1)) sacola[indice].quantidade++
        else if(acao === 'diminuir' && sacola[indice].quantidade > 1) sacola[indice].quantidade--
        salvarPreferencia('evelinSacola', sacola)
        atualizarContadoresEscolhas()
        renderizarEscolhas()
    }
})
window.addEventListener('storage', evento => {
    if(evento.key !== null && !['evelinFavoritos', 'evelinSacola', 'evelinRecentes'].includes(evento.key)) return
    recentes = validarRecentes(lerPreferencia('evelinRecentes'))
    renderizarRecentes()
    favoritos = validarFavoritos(lerPreferencia('evelinFavoritos'))
    sacola = validarSacola(lerPreferencia('evelinSacola'))
    atualizarContadoresEscolhas()
    if(dialogoEscolhas.open) renderizarEscolhas()
})

// Manter a navegação de Tab dentro do detalhe, inclusive no fechamento do ciclo.
dialogoDetalhe.addEventListener('keydown', evento => {
    if(evento.key !== 'Tab') return
    const controles = [...dialogoDetalhe.querySelectorAll('button, a[href], select, input, [tabindex]')].filter(elemento => !elemento.disabled && elemento.tabIndex >= 0 && elemento.getClientRects().length)
    const primeiro = controles[0]
    const ultimo = controles.at(-1)
    if(evento.shiftKey && document.activeElement === primeiro){ evento.preventDefault(); ultimo?.focus() }
    else if(!evento.shiftKey && document.activeElement === ultimo){ evento.preventDefault(); primeiro?.focus() }
})
document.querySelector('#fechar-detalhe').addEventListener('click', () => dialogoDetalhe.close())
dialogoDetalhe.addEventListener('close', () => {
    if(focoDetalhe?.isConnected) focoDetalhe.focus({preventScroll:true})
    else if(dialogoEscolhas.open){
        document.querySelector('#fechar-escolhas').focus({preventScroll:true})
    } else {
        const id = document.querySelector('#conteudo-detalhe .produto')?.dataset.produto
        const card = [...document.querySelectorAll('#produtos-recentes .produto')].find(card => card.dataset.produto === id)
        card?.querySelector('.abrir-detalhe').focus({preventScroll:true})
    }
})

/* 14. Inicialização */

document.querySelectorAll('.cta-quantidade').forEach(texto => {
    texto.textContent = `${produtos.length} peças no catálogo`
})

renderizarRecentes()
atualizarContadoresEscolhas()

campoTamanho.add(new Option('Todos os tamanhos', ''))
tamanhosDisponiveis.forEach(tamanho => campoTamanho.add(new Option(tamanho, tamanho)))
campoTamanho.add(new Option('Consultar tamanho', 'consultar'))

if(document.querySelector('#inicio')){
    renderizarProdutos(document.querySelector('#produtos-novidades'), selecionarProdutos(undefined, '', true).sort((a, b) => a.ordemCatalogo - b.ordemCatalogo).slice(0, 6))
}
criarCategorias()
if(location.hash === '#catalogo') abrirCatalogo(false)

const colecaoV3 = document.querySelector('[data-v3-colecao]')
if(colecaoV3){
    categoriaAtual = colecaoV3.dataset.v3Categoria || undefined
    somenteNovidadesAtual = colecaoV3.dataset.v3Novidades === 'sim'
    document.querySelector('#filtro-novidades').checked = somenteNovidadesAtual
    entregaAtual = colecaoV3.dataset.v3Entrega || ''
    campoEntrega.value = entregaAtual
    abrirCatalogo(false)
}
const parametrosProduto = new URLSearchParams(location.search)
const variacaoSolicitada = parametrosProduto.get('variacao')
const campoVariacaoLink = /^[A-Za-z0-9_-]{1,120}$/u.test(variacaoSolicitada ?? '') ? variacaoSolicitada : null
function mostrarFotoProdutoV3(imagem,produto){
    atribuirFoto(imagem,produto.imagem,larguraFotoDetalhe,true)
    imagem.alt=produto.nome+(produto.corSelecionada?' — '+produto.corSelecionada:'')
}
const painelCompraV3 = document.querySelector('[data-v3-compra]')
if(painelCompraV3){
    const produto=produtosPorId.get(painelCompraV3.dataset.v3Compra)
    if(produto){
        const opcao=variacoesDoProduto(produto).find(v=>v.id===campoVariacaoLink)?.id
        const artigo=painelCompraV3.closest('.v3-detail')
        const foto=artigo.querySelector('[data-v3-foto]')
        const card=criarCard(produto,true,opcao)
        const tamanho = parametrosProduto.get('tamanho')
        const seletor = card.querySelector('.tamanho-sacola')
        if(tamanho && [...seletor.options].some(opcao=>opcao.value===tamanho)){
            seletor.value=tamanho
            sincronizarChipsTamanho(card)
            const link = card.querySelector('.botao-whatsapp')
            link.href='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(criarMensagem(produtoDaVariacao(produto, opcao), tamanho))
        }
        painelCompraV3.replaceChildren(card)
        artigo.querySelector('[data-v3-resumo]').hidden=true
        if(opcao)mostrarFotoProdutoV3(foto,produtoDaVariacao(produto,opcao))
        const galeria=artigo.querySelector('[data-v3-zoom]')
        const ampliar=artigo.querySelector('[data-v3-ampliar]')
        ampliar.hidden=false
        ampliar.addEventListener('click',()=>{
            const atual=produtoDaVariacao(produto,card.dataset.variacao)
            const imagem=galeria.querySelector('img')
            imagem.src='/'+atual.imagem
            imagem.alt=foto.alt
            galeria.showModal()
        })
        galeria.addEventListener('close',()=>ampliar.focus({preventScroll:true}))
        registrarRecente(identificarProduto(produto))
        globalThis.evelinEvento?.('view_item',{item_id:produto.slug})
    }
}
document.querySelectorAll('[data-v3-detalhe]').forEach(botao=>{
    const id=botao.dataset.v3Detalhe
    const produto=produtosPorId.get(id)
    const opcao=variacoesDoProduto(produto).find(v=>v.id===campoVariacaoLink)?.id
    botao.disabled=false
    botao.addEventListener('click',()=>abrirDetalheProduto(id,opcao))
    if(opcao)abrirDetalheProduto(id,opcao)
    else if(produto)globalThis.evelinEvento?.('view_item',{item_id:produto.slug})
})

const slugSolicitado = parametrosProduto.get('produto')
if(slugSolicitado && slugSolicitado.length<=180 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(slugSolicitado)){
    const alias = produtosConsolidados.find(alias => alias.slug === slugSolicitado)
    const encontrados = produtos.filter(produto => alias ? identificarProduto(produto) === alias.produtoId : slugProduto(produto) === slugSolicitado)
    if(encontrados.length === 1){
        const produto = encontrados[0]
        mostrarTodos()
        campoBusca.value = produto.nome
        textoBuscaAtual = produto.nome
        mostrarProdutos()
        const card = [...document.querySelectorAll('#produtos-catalogo .produto')].find(card => card.dataset.produto === identificarProduto(produto))
        card?.querySelector('.abrir-detalhe').focus({preventScroll:true})
        const opcao=variacoesDoProduto(produto).find(v=>v.id===campoVariacaoLink)?.id
        abrirDetalheProduto(identificarProduto(produto), alias?.variacaoId ?? opcao)
    } else mostrarProdutoArquivado(slugSolicitado)
}

/* 15. Header recolhível em todas as telas */

function inicializarHeader() {
    const cabecalho = document.querySelector('header')
    const conteudo = document.querySelector('#conteudo-header')
    const controle = document.querySelector('#alternar-header')
    let recolhido = false
    let inicioGesto = null
    let cliqueDoArraste = false

    function atualizarAltura() {
        document.documentElement.style.setProperty('--altura-header', Math.ceil(cabecalho.getBoundingClientRect().height) + 'px')
    }

    function definirRecolhido(valor) {
        if(valor && document.querySelector('dialog[open]')) return
        if(valor && conteudo.contains(document.activeElement)) controle.focus({preventScroll: true})
        recolhido = valor
        cabecalho.classList.toggle('header-recolhido', valor)
        conteudo.inert = valor
        if(valor) conteudo.setAttribute('aria-hidden', 'true')
        else conteudo.removeAttribute('aria-hidden')
        controle.setAttribute('aria-expanded', String(!valor))
        controle.setAttribute('aria-label', valor ? 'Expandir menu' : 'Recolher menu')
        controle.querySelector('.indicador-header').textContent = valor ? '↓' : '↑'
        atualizarAltura()
    }

    function cancelarGesto() {
        const inicio = inicioGesto
        inicioGesto = null
        cabecalho.classList.remove('header-arrastando')
        if(inicio?.captura?.hasPointerCapture(inicio.id)) inicio.captura.releasePointerCapture(inicio.id)
    }

    function finalizarGesto(id, x, y) {
        const inicio = inicioGesto
        cancelarGesto()
        if(!inicio || inicio.id !== id || inicio.recolhido !== recolhido) return false
        const dx = x - inicio.x
        const dy = y - inicio.y
        if(Math.abs(dy) < 50 || Math.abs(dy) < Math.abs(dx) * 1.5) return false
        if(dy < 0 && !recolhido) definirRecolhido(true)
        else if(dy > 0 && recolhido) definirRecolhido(false)
        return inicio.recolhido !== recolhido
    }

    controle.addEventListener('click', () => definirRecolhido(!recolhido))

    // Touch permanece passivo: Pointer Events pode ser cancelado pelo scroll nativo.
    // Os dois tipos de entrada compartilham o mesmo limite e a mesma direção de gesto.
    cabecalho.addEventListener('touchstart', evento => {
        cancelarGesto()
        if(evento.touches.length !== 1 || document.querySelector('dialog[open]')) return
        const toque = evento.touches[0]
        inicioGesto = {id: toque.identifier, x: toque.clientX, y: toque.clientY, recolhido, tipo: 'touch'}
    }, {passive: true})

    cabecalho.addEventListener('touchmove', evento => {
        if(evento.touches.length !== 1) cancelarGesto()
    }, {passive: true})

    cabecalho.addEventListener('touchend', evento => {
        const inicio = inicioGesto
        if(inicio?.tipo !== 'touch') return
        const toque = [...evento.changedTouches].find(t => t.identifier === inicio.id)
        if(toque) finalizarGesto(toque.identifier, toque.clientX, toque.clientY)
        else cancelarGesto()
    }, {passive: true})

    cabecalho.addEventListener('touchcancel', cancelarGesto, {passive: true})

    cabecalho.addEventListener('pointerdown', evento => {
        if(evento.pointerType === 'touch' || !evento.isPrimary || evento.button !== 0) return
        if(document.querySelector('dialog[open]')) return
        const naAlca = controle.contains(evento.target)
        if(!naAlca && evento.target.closest('a, button, input, select, textarea, img, [role="button"], [contenteditable]')) return
        cancelarGesto()
        const captura = naAlca ? controle : cabecalho
        inicioGesto = {id: evento.pointerId, x: evento.clientX, y: evento.clientY, recolhido, tipo: 'pointer', captura}
        cabecalho.classList.add('header-arrastando')
        captura.setPointerCapture(evento.pointerId)
    })

    cabecalho.addEventListener('pointerup', evento => {
        if(inicioGesto?.tipo !== 'pointer' || inicioGesto.id !== evento.pointerId) return
        const deslocamento = Math.hypot(evento.clientX - inicioGesto.x, evento.clientY - inicioGesto.y)
        const mudou = finalizarGesto(evento.pointerId, evento.clientX, evento.clientY)
        if(mudou || deslocamento > 8){
            // Um arraste ignorado pelo limiar também não deve virar um click na seta.
            cliqueDoArraste = true
            setTimeout(() => { cliqueDoArraste = false }, 0)
        }
    })

    cabecalho.addEventListener('click', evento => {
        if(!cliqueDoArraste) return
        cliqueDoArraste = false
        evento.preventDefault()
        evento.stopPropagation()
    }, true)
    cabecalho.addEventListener('pointercancel', evento => {
        if(inicioGesto?.tipo === 'pointer' && inicioGesto.id === evento.pointerId) cancelarGesto()
    })
    cabecalho.addEventListener('lostpointercapture', evento => {
        if(inicioGesto?.tipo === 'pointer' && inicioGesto.id === evento.pointerId) cancelarGesto()
    })
    window.addEventListener('blur', cancelarGesto)
    window.addEventListener('resize', cancelarGesto, {passive: true})
    if(typeof ResizeObserver === 'function'){
        new ResizeObserver(atualizarAltura).observe(cabecalho)
    } else {
        window.addEventListener('resize', atualizarAltura, {passive: true})
        conteudo.addEventListener('transitionend', atualizarAltura)
    }
    cabecalho.classList.add('header-recolhivel')
    controle.hidden = false
    definirRecolhido(false)
}

inicializarHeader()

/* Experiência de loja: controles complementares, sem duplicar estado do catálogo. */
function sincronizarChipsTamanho(card) {
 const area=card.querySelector('.chips-tamanho'),select=card.querySelector('.tamanho-sacola')
 if(!area)return
 const existing=[...area.querySelectorAll('button')],values=[...select.options].map(o=>o.value).filter(Boolean)
 if(existing.length===values.length&&existing.every((b,i)=>b.textContent===values[i])){existing.forEach(b=>b.setAttribute('aria-pressed',String(select.value===b.textContent)));return}
 area.replaceChildren()
 for(const option of select.options){if(!option.value)continue;const button=document.createElement('button');button.type='button';button.textContent=option.value;button.setAttribute('aria-pressed',String(select.value===option.value));button.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sincronizarChipsTamanho(card)});area.appendChild(button)}
}
const filtrosLoja=document.querySelector('#dialogo-filtros'),alvoFiltros=document.querySelector('#conteudo-filtros'),filtrosMovidos=[]
function organizarFiltrosLoja(){
 if(innerWidth<=768 && !filtrosMovidos.length){for(const node of document.querySelectorAll('.catalogo-controles > :not(.controle-busca),#filtros-categorias,.filtros-especiais')){const marker=document.createComment('posição dos filtros');node.before(marker);filtrosMovidos.push({node,marker});alvoFiltros.appendChild(node)}}
 else if(innerWidth>768 && filtrosMovidos.length){if(filtrosLoja.open)filtrosLoja.close();for(const {node,marker} of filtrosMovidos){marker.replaceWith(node)}filtrosMovidos.length=0}
}
document.querySelector('#abrir-filtros').addEventListener('click',()=>filtrosLoja.showModal())
document.addEventListener('click',event=>{
 const action=event.target.closest('[data-loja]')?.dataset.loja
 if(action==='fechar-filtros')filtrosLoja.close()
 if(action==='catalogo'){if(dialogoEscolhas.open)dialogoEscolhas.close();mostrarTodos()}
 if(action==='novidades'){mostrarTodos();document.querySelector('#filtro-novidades').checked=true;document.querySelector('#filtro-novidades').dispatchEvent(new Event('change',{bubbles:true}))}
 if(action==='entrega'){mostrarTodos();campoEntrega.value='entrega-rapida';campoEntrega.dispatchEvent(new Event('change',{bubbles:true}))}
 if(action==='favoritos')document.querySelector('#abrir-favoritos').click()
 if(action==='sacola')document.querySelector('#abrir-sacola').click()
 const step=event.target.closest('[data-quantidade]');if(step){const input=step.parentElement.querySelector('input');input.value=String(Math.min(99,Math.max(1,Number(input.value||1)+Number(step.dataset.quantidade))));input.dispatchEvent(new Event('change',{bubbles:true}))}
})
addEventListener('resize',organizarFiltrosLoja);organizarFiltrosLoja()
const sincronizarControlesLoja=()=>{for(const type of ['favoritos','sacola'])document.querySelector('[data-contador-mobile="'+type+'"]').textContent=document.querySelector('#contador-'+type).textContent;const n=document.querySelector('#filtros-ativos').querySelectorAll('button').length;document.querySelector('#abrir-filtros').textContent='Filtrar'+(n?' ('+n+')':'')}
new MutationObserver(sincronizarControlesLoja).observe(document.querySelector('#filtros-ativos'),{childList:true})
for(const type of ['favoritos','sacola'])new MutationObserver(sincronizarControlesLoja).observe(document.querySelector('#contador-'+type),{childList:true,subtree:true})
sincronizarControlesLoja()
if(document.querySelector('#inicio')) renderizarProdutos(document.querySelector('#produtos-entrega'),produtos.filter(p=>p.entregaRapida).slice(0,3))

document.querySelector('.busca-header').addEventListener('submit',event=>{event.preventDefault();mostrarTodos();campoBusca.value=document.querySelector('#busca-header').value;campoBusca.dispatchEvent(new Event('input',{bubbles:true}));campoBusca.focus()})

document.addEventListener('change',event=>{
    const card=event.target.closest('.produto')
    if(!card || !event.target.matches('.tamanho-sacola,.quantidade-produto input'))return
    const produto=produtoDaVariacao(produtosPorId.get(card.dataset.produto),card.dataset.variacao)
    sincronizarLinkDaPeca(card, produto)
    const link=card.querySelector('.botao-whatsapp')
    if(estaDisponivel(produto)){
        const quantidade=Number(card.querySelector('.quantidade-produto input')?.value||1)
        link.href='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(criarMensagem(produto,card.querySelector('.tamanho-sacola').value||null,quantidade))
    }
    sincronizarChipsTamanho(card)
    if(event.target.matches('.tamanho-sacola'))registrarRecente(card.dataset.produto)
})

/* Hero: usa exatamente a mesma coleção que alimenta os cards Novo. */
const paletaNeutraHero = {fundo:'#F1E5DF'}

function corSuaveHero(imagem, categoria) {
    // Fotografias verticais com a peça centrada. Em outros enquadramentos, usar o neutro.
    if(!imagem.naturalWidth || imagem.naturalHeight / imagem.naturalWidth < 1.25) return paletaNeutraHero
    const largura=40, altura=48
    const canvas=document.createElement('canvas')
    canvas.width=largura; canvas.height=altura
    const contexto=canvas.getContext('2d',{willReadFrequently:true})
    if(!contexto) return paletaNeutraHero
    try {
        contexto.drawImage(imagem,0,0,largura,altura)
        const pixels=contexto.getImageData(0,0,largura,altura).data
        const faixas=categoria==='Saias' ? [[.45,.56],[.57,.68]]
            : ['Vestidos','Conjuntos','Outros'].includes(categoria) ? [[.34,.44],[.46,.56]]
            : [[.30,.38],[.39,.47]]
        const amostrar=(inicio,fim,cima,baixo)=>{
            const cores=[]
            for(let y=Math.ceil(cima*altura);y<baixo*altura;y++){
                for(let x=Math.ceil(inicio*largura);x<fim*largura;x++){
                    const i=(y*largura+x)*4
                    if(pixels[i+3]>240)cores.push([pixels[i],pixels[i+1],pixels[i+2]])
                }
            }
            return cores
        }
        const centro=faixas.map(([a,b])=>amostrar(.40,.60,a,b))
        const laterais=faixas.flatMap(([a,b])=>[...amostrar(.06,.22,a,b),...amostrar(.78,.94,a,b)])
        if(centro.some(faixa=>faixa.length<20) || laterais.length<20)return paletaNeutraHero
        const distancia=(a,b)=>Math.hypot(...a.map((canal,i)=>canal-b[i]))
        const vizinhas=(lista,cor)=>lista.filter(pixel=>distancia(pixel,cor)<=34)
        const candidatas=centro[0].filter(([r,g,b])=>{
            const max=Math.max(r,g,b), min=Math.min(r,g,b)
            // Tons quentes próximos de pele ou iluminação são ambíguos sem segmentação.
            return max>=26 && max<236 && max-min>=15 && !(r>=g && g>b && r-g<55)
        })
        let melhor=null
        for(const cor of candidatas){
            const grupos=centro.map(faixa=>vizinhas(faixa,cor))
            const proporcao=Math.min(...grupos.map((grupo,i)=>grupo.length/centro[i].length))
            const cenario=vizinhas(laterais,cor).length/laterais.length
            const score=proporcao-cenario
            if(proporcao>=.46 && cenario<=.20 && (!melhor || score>melhor.score))melhor={grupos,score}
        }
        if(!melhor)return paletaNeutraHero
        const tecido=melhor.grupos.flat()
        const media=[0,1,2].map(i=>tecido.reduce((soma,cor)=>soma+cor[i],0)/tecido.length)
        const hexadecimal=canais=>'#'+canais.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('')
        return {fundo:hexadecimal(media)}
    } catch {return paletaNeutraHero}
}

async function paletaDaFotoHero(produto, imagem) {
    const revisada=paletasHero[produto.identityKey]
    const caminho=new URL(imagem.src).pathname
    if(revisada && caminho.endsWith('/assets/imagens/produtos/'+revisada.foto)){
        const hashDoBuild=typeof fotosV3 === 'undefined' ? undefined : fotosV3.index[caminho.slice(1)]?.hash
        if(hashDoBuild)return hashDoBuild===revisada.sha256 ? {fundo:revisada.tecido} : corSuaveHero(imagem,produto.categoria)
        try {
            const resposta=await fetch(imagem.src,{cache:'force-cache'})
            if(resposta.ok){
                const bytes=await resposta.arrayBuffer()
                const hash=await crypto.subtle.digest('SHA-256',bytes)
                const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')
                if(hex===revisada.sha256)return {fundo:revisada.tecido}
            }
        } catch { /* Uma foto sem verificação usa o mesmo caminho das futuras coleções. */ }
    }
    return corSuaveHero(imagem,produto.categoria)
}

function inicializarCarrosselHero() {
    const area=document.querySelector('#inicio')
    if(!area || typeof selecionarDestaquesHero!=='function')return
    const slides=selecionarDestaquesHero(produtos)
    if(!slides.length){area.querySelector('.hero-midia').hidden=true;area.querySelector('#hero-produto').hidden=true;return}
    const controles=area.querySelector('.hero-controles'), indicadores=area.querySelector('#hero-indicadores')
    const texto=area.querySelector('#hero-produto')
    const status=area.querySelector('#hero-status'), reduz=matchMedia('(prefers-reduced-motion: reduce)')
    let atual=0, pedido=0, visivel=true, progresso=null, mouseNaFoto=false, usandoTeclado=false
    const paletasPorFoto=new Map()
    let corAtual=canaisHero(area.style.getPropertyValue('--hero-fundo') || paletaNeutraHero.fundo), quadroFundo
    function mudarFundo(fundo){
        cancelAnimationFrame(quadroFundo)
        const origem=corAtual, destino=canaisHero(fundo)
        const inicio=performance.now()
        const renderizar=(agora)=>{
            const tempo=reduz.matches ? 1 : Math.min(1,Math.max(0,(agora-inicio)/600))
            const peso=tempo*tempo*(3-2*tempo)
            corAtual=origem.map((canal,i)=>Math.round(canal+(destino[i]-canal)*peso))
            // Trocar o texto no mesmo quadro evita perda de contraste durante a transição.
            area.style.setProperty('--hero-fundo',tempo===1 ? fundo : 'rgb('+corAtual.join(',')+')')
            area.style.setProperty('--hero-texto-cor',textoSobreFundoHero(corAtual))
            if(tempo<1)quadroFundo=requestAnimationFrame(renderizar)
        }
        renderizar(inicio)
    }
    const botoes=slides.map((p,i)=>{
        const button=document.createElement('button')
        button.type='button';button.setAttribute('aria-label','Mostrar '+p.nome+' — '+(i+1)+' de '+slides.length)
        const barra=document.createElement('span'), preenchimento=document.createElement('span')
        barra.className='hero-barra';barra.setAttribute('aria-hidden','true')
        preenchimento.className='hero-progresso'
        barra.append(preenchimento);button.append(barra)
        button.addEventListener('click',()=>mostrar(i,true))
        indicadores.appendChild(button);return button
    })
    function suspenderRotacao(){
        const foco=area.contains(document.activeElement) && (usandoTeclado || document.activeElement.matches(':focus-visible'))
        return !visivel || document.hidden || reduz.matches || foco || mouseNaFoto
    }
    function sincronizarProgresso(){
        if(!progresso || progresso.playState==='finished')return
        if(suspenderRotacao())progresso.pause()
        else progresso.play()
    }
    function iniciarProgresso(){
        progresso?.cancel()
        progresso=null
        if(reduz.matches || slides.length<2)return
        progresso=botoes[atual].querySelector('.hero-progresso').animate(
            [{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:5000,fill:'forwards'})
        const versao=pedido
        progresso.onfinish=()=>{
            if(versao===pedido)mostrar(atual+1,false,true)
        }
        sincronizarProgresso()
    }
    async function mostrar(index,manual=false,automatica=false){
        if(manual)progresso?.pause()
        const versao=++pedido, destino=(index+slides.length)%slides.length, p=slides[destino]
        const anterior=area.querySelector('.hero-ativa')
        const file=produtoDaVariacao(p).imagem
        const emTela=anterior.getAttribute('src')?.replace(/^\//,'')===file
        const imagem=emTela ? anterior : area.querySelector('.hero-reserva')
        if(!emTela){
            atribuirFoto(imagem,file,typeof fotosV3 === 'undefined' ? '100vw' : fotosV3.heroSizes,true)
        }
        try{await imagem.decode()}catch{if(versao===pedido && area.dataset.heroIndex!==undefined)iniciarProgresso();return}
        const chave=p.identityKey+'|'+imagem.src
        if(!paletasPorFoto.has(chave))paletasPorFoto.set(chave,paletaDaFotoHero(p,imagem))
        const paleta=await paletasPorFoto.get(chave)
        if(versao!==pedido)return
        if(automatica && suspenderRotacao()){
            iniciarProgresso();return
        }
        imagem.alt=p.nome;imagem.removeAttribute('aria-hidden')
        if(!emTela){
            anterior.setAttribute('aria-hidden','true');anterior.alt=''
            anterior.classList.replace('hero-ativa','hero-reserva');imagem.classList.replace('hero-reserva','hero-ativa')
        }
        atual=destino;area.dataset.heroIndex=String(atual);area.dataset.heroProduto=p.identityKey
        mudarFundo(paleta.fundo)
        texto.textContent=p.nome+' · '+(atual+1)+' / '+slides.length
        const link=area.querySelector('#hero-link')
        if(link)link.href='/produto/'+slugProduto(p)+'/'
        if(manual)status.textContent='Destaque '+(atual+1)+' de '+slides.length+': '+p.nome
        botoes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===atual)))
        iniciarProgresso()
    }
    area.querySelector('#hero-anterior').addEventListener('click',()=>mostrar(atual-1,true))
    area.querySelector('#hero-proximo').addEventListener('click',()=>mostrar(atual+1,true))
    area.addEventListener('focusin',sincronizarProgresso)
    area.addEventListener('focusout',()=>queueMicrotask(()=>{
        if(!area.contains(document.activeElement))usandoTeclado=false
        sincronizarProgresso()
    }))
    area.addEventListener('pointerdown',()=>{usandoTeclado=false})
    const midia=area.querySelector('.hero-midia')
    midia.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){mouseNaFoto=true;sincronizarProgresso()}})
    midia.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){mouseNaFoto=false;sincronizarProgresso()}})
    area.addEventListener('keydown',event=>{
        if(!['ArrowLeft','ArrowRight'].includes(event.key))return
        usandoTeclado=true
        event.preventDefault();mostrar(atual+(event.key==='ArrowRight'?1:-1),true)
    })
    let inicio=null
    area.querySelector('.hero-midia').addEventListener('touchstart',event=>{const t=event.touches[0];inicio={x:t.clientX,y:t.clientY}},{passive:true})
    area.querySelector('.hero-midia').addEventListener('touchend',event=>{
        if(!inicio)return
        const t=event.changedTouches[0],dx=t.clientX-inicio.x,dy=t.clientY-inicio.y;inicio=null
        if(Math.abs(dx)>=50 && Math.abs(dx)>Math.abs(dy)*1.5)mostrar(atual+(dx<0?1:-1),true)
    },{passive:true})
    document.addEventListener('visibilitychange',sincronizarProgresso)
    reduz.addEventListener('change',()=>{if(area.dataset.heroIndex!==undefined)iniciarProgresso()})
    if(typeof IntersectionObserver==='function')
        new IntersectionObserver(entries=>{visivel=entries[0].isIntersecting;sincronizarProgresso()}).observe(area)
    controles.hidden=slides.length<2
    mostrar(0)
}
inicializarCarrosselHero()
