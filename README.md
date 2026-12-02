# Evelin Boutique Delivery — V2

Catálogo de moda feminina para descobrir peças, guardar escolhas e solicitar um orçamento pelo WhatsApp. O projeto usa **HTML, CSS e JavaScript puro**, sem framework, backend ou pagamento online.

## Catálogo

**Estado do catálogo:** **416 produtos**, incluindo as variantes de Conjunto Pamela e Conjunto Mikaelly e cinco omissões históricas confirmadas. O YAML do workflow semanal mantém a configuração existente; a implementação interna do reconciliador incorpora a evolução descrita abaixo.

- **416 produtos** em **7 categorias**: Vestidos, Blusas, Saias, Conjuntos, Camisas, Blazers e Outros.
- **29 novidades** dos dois lotes mais recentes: o lote técnico **lote-2026-11-28** e **Magnific**, sem limite fixo de peças. Peças reapresentadas usam o cadastro existente; modelos e variantes diferentes de mesmo nome têm identidades e links próprios.
- Catálogo completo inicialmente fechado, sem renderizar seus produtos; CTA **Explorar catálogo completo** com quantidade dinâmica.
- Busca por nome e categoria, sem distinção de acentos ou maiúsculas/minúsculas, por início de palavra.
- Categorias dinâmicas e filtros por tamanho, entrega rápida, faixa de preço e **Novidades**, combináveis com busca e ordenação. Os filtros mostram contagens e seleções ativas removíveis.
- Seleção da boutique e ordenação por nome **A–Z / Z–A** ou **menor / maior preço**. Produtos com preço a consultar ficam no fim das duas ordenações por preço.
- Paginação incremental de **24 produtos**, contador total e quantidade exibida. Alterar filtros, busca ou ordenação reinicia o lote; **Limpar filtros** restaura a seleção inicial.
- Imagens proporcionais com lazy loading, tamanhos conhecidos e etiquetas que destacam novidades e Entrega rápida.

## Preços

- **309 produtos** com preço regular confirmado; **107 produtos** permanecem com **Consultar preço**, sem valores fictícios.
- **Black Friday encerrada: nenhuma oferta ativa.** Os preços regulares já aprovados são os valores vigentes, sem desconto, preço riscado ou badge da campanha. O filtro da campanha permanece oculto e desabilitado.
- O suporte técnico a campanhas é preservado, mas o histórico registra `campaigns.blackFriday.active: false`. A rotação dos lotes de novidades não reativa descontos; o atualizador automático não pode alterar essa configuração.
- A sacola e as mensagens do WhatsApp usam os preços regulares. Peças sem preço confirmado ficam identificadas separadamente e não entram no subtotal das peças com preço conhecido.

## Escolhas e atendimento

- **Favoritos**: guardar/remover peças e consultar um painel próprio.
- **Sacola de orçamento**: escolher um tamanho, agrupar peças por produto/tamanho, ajustar quantidades e remover itens. Adicionar não conclui uma compra.
- **WhatsApp individual e coletivo**: mensagens com nomes, tamanhos conhecidos, preços regulares quando confirmados e consulta de disponibilidade.
- **Vistos recentemente**: até 8 peças, sem repetição, mais recente primeiro; faixa horizontal acessível por toque e teclado. Registra abertura de detalhe, favorito, escolha de tamanho, adição à sacola, WhatsApp e compartilhamento; rolar a página não registra visualizações.
- **Detalhe do produto**: toque na imagem para ampliar e usar as mesmas ações; painel com fechamento, Escape e retorno do foco.
- **Você também pode gostar**: sugestões no detalhe priorizam a mesma categoria e categorias relacionadas, usando entrega rápida como desempate, sem repetir o produto aberto. Todas as peças recomendadas podem ser pedidas.
- **Compartilhar**: Web Share quando disponível; fallback de cópia da mensagem/link e cópia manual se a área de transferência estiver bloqueada. Links localizam e abrem o detalhe; variantes de mesmo nome possuem links próprios.
- Favoritos, sacola e recentes usam respectivamente `evelinFavoritos`, `evelinSacola` e `evelinRecentes` no localStorage. Armazenam identificadores, não objetos completos; a sacola inclui tamanho e quantidade. Dados inválidos são ignorados; bloqueio de armazenamento permite continuar na sessão.

## Dados e interface

Os dados dos produtos ficam no JavaScript. Informações desconhecidas são representadas por `null`; referências internas não são exibidas nos cards. Os identificadores dos produtos anteriores foram preservados para manter favoritos, sacola e recentes já salvos.

**Todos os 416 produtos podem ser comprados**, com tamanho quando conhecido, quantidade na sacola e pedido individual ou coletivo pelo WhatsApp. Todos possuem `disponivel: true`; esse campo fica reservado à permissão de compra, separada da entrega. Não há fluxo de reposição ou aviso de retorno nesta versão.

O campo independente `entregaRapida` define somente o benefício de entrega: **15 produtos** confirmados possuem `entregaRapida: true` e exibem o selo **ENTREGA RÁPIDA**; os **401 demais** possuem `entregaRapida: false`, continuam normalmente compráveis e não recebem selo de estado. Os filtros **Entrega rápida** e **Outros produtos** usam esse campo e contagens dinâmicas. Entrega rápida não altera preços nem novidades. Imagens continuam coloridas e itens salvos anteriormente na sacola são preservados, sem limpeza do localStorage. A confirmação do pedido e das condições de entrega acontece pelo atendimento; a página não representa estoque automático.

A seção **Como comprar** orienta o uso do catálogo, da sacola e do WhatsApp. O Instagram oficial é **[@contato.evelinboutique](https://www.instagram.com/contato.evelinboutique/)**, também acessível no cabeçalho, no contato e no rodapé.

Layout responsivo para desktop, tablet e celular; identidade rosada/bege, apresentação, novidades, categorias, catálogo, Sobre, Contato e footer preservados. Controles possuem labels, foco visível e ações por botões/links adequados.

## Tecnologias e estrutura

- `index.html`: estrutura, controles e painéis nativos.
- `style.css`: identidade visual, cards, painéis e responsividade.
- `script.js`: produtos, catálogo, filtros, ordenação, paginação, escolhas e WhatsApp.
- `assets/imagens/produtos/`: imagens utilizadas pelo catálogo.

## Publicação e manutenção

O nome oficial da loja é **Evelin Boutique Delivery** e seu domínio oficial é **[evelinboutiquedelivery.com.br](https://evelinboutiquedelivery.com.br/)**.

Projeto estático compatível com **GitHub Pages**, sem compilação. A publicação depende da configuração do repositório e do envio das alterações aprovadas. Consulte `AGENTS.md` antes de modificar o projeto.

## Atualização automática do catálogo

**Automação semanal ativa:** toda **sexta-feira às 09:10**, no timezone **America/Sao_Paulo**, com cron `10 9 * * 5`. O workflow **Atualizar catálogo** (`.github/workflows/atualizar-catalogo.yml`) consulta o [catálogo público autorizado da Maria Amore](https://sites.google.com/view/mariaamorecatalogo/cat%C3%A1logo). A execução manual por `workflow_dispatch` continua disponível. O GitHub pode atrasar o início das execuções; o horário configurado não é garantia de início exato.

Somente os produtos dos **dois lotes mais recentes** recebem `NOVO`. A detecção busca uma subsequência ordenada e compacta do último lote conhecido e considera candidatos somente os blocos anteriores a essa fronteira. O lote técnico `lote-2026-11-28` possui **14 identidades**, com 13 cadastros criados e reutilização da Camisa Maisa. Conjunto Pamela e Conjunto Mikaelly possuem **duas variantes visuais distintas cada**, com IDs, imagens, links e itens de sacola separados; essas fotos não representam apenas ângulos alternativos de um único cadastro. Os 409 IDs e links anteriores foram preservados.

A âncora principal desse lote exige pelo menos **12 das 14 identidades** corroboradas, densidade mínima de 80% e janela efetiva de até 16 itens. Magnific permanece como âncora secundária original, sem recalibrar sua ordem silenciosamente. O fallback só pode confirmar o contexto e uma fronteira principal parcial segura; nunca oferece o lote principal conhecido como lançamento. Se nenhuma fronteira for segura, a execução é interrompida. Tipos explícitos, referências, fingerprints das imagens e metadados corroboram o reconhecimento. Nome igual ou imagem compartilhada, isoladamente, não comprovam a identidade de um produto.

No fluxo publicado, uma execução com a âncora no topo informa **Nenhum produto novo encontrado**, preserva os lotes e não cria commit. Alterações e ambiguidades no histórico abaixo da fronteira não geram lançamentos. Um inventário compacto dos blocos já observados também impede tratar um bloco histórico reposicionado como lançamento. Esse fluxo não remove produtos antigos por ausência na fonte; Entrega rápida permanece uma classificação própria da loja. A rotina confere duas leituras HTTP contra o Chrome renderizado, incluindo visibilidade e ordem real; diferenças materiais ou instabilidade interrompem a execução. O Chrome deve estar instalado (`CHROME_PATH` permite indicar seu executável).

Para apenas investigar a fonte, use `npm run catalogo:diagnosticar` ou `node scripts/atualizar-catalogo.mjs --diagnostico-fronteira`. Esse modo nunca cria lote ou altera dados/imagens do catálogo. Gera o relatório detalhado e capturas somente na pasta local ignorada, com comparação HTTP/Chrome e desktop/celular. Uma hipótese abaixo do quórum é identificada como não aprovada, sem autorizar cadastro.

Para executar manualmente, abra **GitHub → Actions → Atualizar catálogo → Run workflow**, selecionando `main`. Consulte o resultado, logs e `GITHUB_STEP_SUMMARY` nessa mesma área do GitHub Actions. A concorrência usa o grupo `atualizar-catalogo-main`, com `cancel-in-progress: false`, para impedir execuções simultâneas sem cancelar uma atualização em andamento. Se a âncora não for encontrada, a fonte estiver parcial, as duas leituras divergirem ou algum candidato exigir revisão, a execução inteira é interrompida: nenhum lote parcial é publicado. Para conferir localmente sem alterar dados, instale as ferramentas com `npm ci --ignore-scripts` e use `node scripts/atualizar-catalogo.mjs --dry-run`. Os testes são executados com `npm test`.

No fluxo publicado, somente um lançamento válido, com dados e imagens confirmados e todos os testes aprovados, permite criar commit, enviar a `origin/main` e solicitar o **mesmo build de Pages já configurado**. Sem lançamento, não há commit vazio, push, alteração do histórico ou rotação das novidades. O token temporário do GitHub usa somente `contents: write` e `pages: write`, sem PAT ou chaves gravadas. Não há alteração de domínio, DNS, HTTPS ou CNAME.

Para pausar as execuções automáticas e manuais, abra o menu do workflow no GitHub Actions e escolha **Disable workflow**. **Enable workflow** reativa os dois gatilhos existentes no arquivo. A automação não usa IA, API paga ou credenciais gravadas no repositório.

### Reconciliação do catálogo

A reconciliação compara o catálogo inteiro com os produtos públicos e o histórico para separar produtos presentes, ausentes, faltantes, ambíguos e restauráveis. **O YAML do workflow mantém a configuração existente e executa os módulos de reconciliação. Arquivamento automático permanece desabilitado.** A correção das duas variantes não autoriza outras inclusões ou retiradas por suposição.

**Arquivamento automático desabilitado:** `reconciliation.automaticArchivingEnabled: false`. O registro periódico de observações também permanece desativado (`persistObservations: false`). O executor usa opções desabilitadas por padrão; o publicador exige autorização já existente no histórico anterior. Esses recursos permanecem desativados na execução do workflow.

O mapa persistente `sourceIdentities`, em `data/catalog-history.json`, cobre os 416 IDs públicos. Guarda referências, nomes conhecidos, descrições, grades, imagens-fonte, proveniência e memória temporal; não contém custos, URLs temporárias, cookies ou tokens. A correspondência global permite no máximo um dono para cada grupo da fonte. Fotografias compartilhadas entre peças de tipos diferentes permanecem separadas. Empates, conflitos e variantes não confirmadas ficam para revisão.

Uma fotografia pode ter bytes diferentes por metadados ou codificação. Além do SHA do arquivo, o comparador verifica o SHA de **todos os pixels RGB decodificados e das dimensões**, combinado com tipo, nome, metadados e histórico. Miniaturas e similaridade visual são apenas diagnósticos; não se amplia um limiar para forçar correspondências. Uma troca real de fotografia exige confirmação por referência e metadados suficientes. O Vestido Fernanda permanece pendente por diferença de acabamento; sua imagem não foi substituída.

Cada produto termina como **PRESENTE**, **AMBÍGUO** ou **AUSENTE CONFIRMADO**. Não conseguir identificar uma peça não prova retirada. Um legado `legacy-unresolved` continua normalmente no catálogo e não pode ser arquivado automaticamente. Só uma identidade confirmada antes da execução, sem alternativa plausível, pode futuramente gerar ausência confirmada.

Uma retirada exige duas leituras HTTP independentes, concordância com a página renderizada no Chrome, fingerprints completos das imagens, fonte estável e estruturalmente completa, quantidade dentro da faixa histórica e âncora reconhecida nas duas leituras. Uma leitura parcial, divergência ou identidade ambígua impede confirmar ausência. **Identidade, saúde da fonte e evidências são a proteção principal.** O orçamento de retirada é uma camada adicional: sem histórico confirmado, uma peça por execução, limitado também a 1% do catálogo público; ampliar exige revisão humana.

A memória inclui `lastSeenAt`, `lastSeenRun`, `missingSince`, `missingRuns` e `requiredMissingRuns`. Reprocessamentos não contam duas vezes no mesmo período semanal de São Paulo nem fazem o histórico voltar no tempo. Recém-mapeados exigem duas execuções de ausência; o mecanismo permite uma para futuros cadastros de origem forte, com presença anterior comprovada. Fonte incompleta não avança ausências. O dry-run apenas projeta essa memória; persistência periódica e remoção continuam desabilitadas.

O arquivamento preserva um snapshot completo no histórico, incluindo ID, slug, dados e evidências. Não apaga imagens ou converte a peça em um produto indisponível: retira o cadastro do catálogo ativo. IDs arquivados são ignorados em favoritos, sacola e recentes; um link antigo abre um aviso seguro com retorno ao catálogo e sem controles de compra. A restauração exige correspondência confirmada e recupera o snapshot com o mesmo ID, slug e imagem, sem criar um cadastro duplicado ou transformar o retorno em lançamento.

O comando `npm run catalogo:dry-run` apenas calcula e relata o plano; não grava alterações permanentes nos produtos, imagens ou histórico. Relatórios, inventários e evidências locais ficam em diretório ignorado pelo Git. A simulação de arquivamento/restauração no navegador usa dados servidos em memória e não modifica o catálogo real. A aplicação de qualquer plano depende das proteções e permissões configuradas.

## Limitações atuais

- Sem login, autenticação, backend, painel administrativo ou banco de dados.
- Sem checkout ou pagamento online; a confirmação do pedido e da disponibilidade acontece pelo WhatsApp.
- Escolhas salvas no navegador/dispositivo; não há sincronização entre dispositivos. Limpar dados do site remove essas escolhas.
- Armazenamento bloqueado mantém escolhas apenas na sessão; alterações simultâneas entre abas podem substituir o último estado salvo.
- IDs e slugs existentes são preservados; mudanças futuras de identidade exigem migração explícita das preferências e dos links.
- Compartilhamento e cópia dependem do suporte e das permissões do navegador.
- Identificações ambíguas e imagens com enquadramento/resolução limitada ficam documentadas para revisão humana.
