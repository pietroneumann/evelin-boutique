# Evelin Boutique Delivery

## V3 local

A branch `evelin-v3` prepara rotas estáticas com Astro e TypeScript. O catálogo comercial fica em `data/storefront.json`. O importador continua separado. O snapshot inicial é o commit `f208f94d51961c257244d7a958154218fac92071`.

No Windows, abra `Abrir-Evelin-V3.cmd` nesta pasta para visualizar o build. Para editar com recarga automática, execute `Abrir-Evelin-V3.cmd dev`. Use o endereço **Local** exibido pelo Astro. O `index.html` da raiz é o molde da loja. No Live Server ele não executa o bootstrap que entrega os dados.

```sh
npm ci
npm run v3:check
npm test
npm run v3:build -- verificacao/v3-release-visual
node tests/v3-build.integration.mjs verificacao/v3-release-visual
```

Em um terminal na raiz da V3, com Node 24, use `npm run v3:dev` para trabalhar nos arquivos ou `npm run v3:preview` para servir o build auditado. Ambos ficam em `127.0.0.1` e iniciam na porta 4321 ou na próxima livre. Para abrir o navegador junto, acrescente `-- --open`. Para interromper, use Ctrl+C.

O desenvolvimento usa as fotos originais. O artefato auditado em `verificacao/v3-release-visual/` inclui versões responsivas WebP sem alterar os originais nem os hashes do importador. Para reconstruir, escolha outro destino ignorado e selecione-o no preview com `--outDir`. O comando legado `site:build` permanece separado do build da V3. Consulte o [plano técnico](docs/v3-plano.md), o [plano de hospedagem e rollback](docs/v3-hospedagem.md) e os [contratos de automação e métricas](docs/v3-operacao.md).

## Operação atual da V2

Catálogo de moda feminina para descobrir peças, guardar escolhas e solicitar um orçamento pelo WhatsApp. O projeto usa **HTML, CSS e JavaScript puro**, sem framework, backend ou pagamento online.

## Catálogo

**Estado do catálogo:** **442 produtos**, incluindo 11 modelos da Coleção especial Fim de Ano. O candidato histórico Malu foi retirado antes de sua primeira publicação após confirmação de ausência na fonte atual. As inclusões históricas anteriores, 16 retiradas controladas e quatro consolidações por apresentação permanecem preservadas. Imagens, identidades e snapshots históricos são mantidos. A agenda semanal foi preservada; a publicação foi preparada para usar um artefato restrito.

- **442 produtos** em **7 categorias**: Vestidos, Blusas, Saias, Conjuntos, Camisas, Blazers e Outros.
- Prévia de **6 novidades na home**, com botão **Ver todas as novidades** para abrir o catálogo filtrado. Coleções compactas, com imagem e contagem, ficam logo abaixo dos benefícios.
- **11 novidades**: somente os produtos da **Coleção especial Fim de Ano**, último lote confirmado. Cada lançamento substitui o anterior na seleção Novo; produtos antigos continuam no catálogo.
- **Variações em 52 modelos**, com 123 opções: miniaturas, foto, grade e preço próprios no detalhe. Versões técnicas conservam suas descrições de tecido/modelagem. Denominações não confirmadas usam rótulos neutros como **Variação 1**. Fotos adicionais e modelos homônimos de construção diferente não viram cores automaticamente. Peças distintas podem reutilizar uma fotografia compartilhada confirmada, mantendo identidade e descrição próprias.
- Catálogo completo inicialmente fechado, sem renderizar seus produtos; CTA **Explorar catálogo completo** com quantidade dinâmica.
- Busca por nome e categoria, sem distinção de acentos ou maiúsculas/minúsculas, por início de palavra.
- Categorias dinâmicas e filtros por tamanho, entrega rápida, faixa de preço e **Novidades**, combináveis com busca e ordenação. Os filtros mostram contagens e seleções ativas removíveis.
- Seleção da boutique e ordenação por nome **A–Z / Z–A** na ordenação geral. **Menor / maior preço** ficam junto da faixa de preço, em um controle separado; escolher uma ordenação substitui a outra. Produtos com preço a consultar ficam no fim das duas ordenações por preço.
- Paginação incremental de **24 produtos**, contador total e quantidade exibida. Alterar filtros, busca ou ordenação reinicia o lote; **Limpar filtros** restaura a seleção inicial.
- Imagens proporcionais com lazy loading, tamanhos conhecidos e etiquetas que destacam novidades e Entrega rápida.

## Preços

- **352 produtos** com preço regular confirmado na opção principal; **90 produtos** permanecem com **Consultar preço**, sem valores fictícios. As variações da Julieta e da Samara têm preço confirmado na fonte atual; seus campos históricos principais foram preservados.
- **Black Friday encerrada: nenhuma oferta ativa.** Os preços regulares já aprovados são os valores vigentes, sem desconto, preço riscado ou badge da campanha. O filtro da campanha permanece oculto e desabilitado.
- O suporte técnico a campanhas é preservado, mas o histórico registra `campaigns.blackFriday.active: false`. A rotação dos lotes de novidades não reativa descontos; o atualizador automático não pode alterar essa configuração.
- A sacola e as mensagens do WhatsApp usam os preços regulares. Peças sem preço confirmado ficam identificadas separadamente e não entram no subtotal das peças com preço conhecido.

## Escolhas e atendimento

- **Favoritos**: guardar/remover peças e consultar um painel próprio.
- **Sacola de orçamento**: escolher tamanho e variação quando existentes, manter cores diferentes em linhas separadas, ajustar quantidades e remover itens. Adicionar não conclui uma compra.
- **WhatsApp individual e coletivo**: mensagens com nomes, cor/estampa escolhida, tamanhos conhecidos, preços regulares quando confirmados e consulta de disponibilidade.
- **Vistos recentemente**: até 8 peças, sem repetição, mais recente primeiro; faixa horizontal acessível por toque e teclado. Registra abertura de detalhe, favorito, escolha de tamanho, adição à sacola, WhatsApp e compartilhamento; rolar a página não registra visualizações.
- **Detalhe do produto**: toque na imagem para ampliar e usar as mesmas ações; painel com fechamento, Escape e retorno do foco.
- **Você também pode gostar**: sugestões no detalhe priorizam a mesma categoria e categorias relacionadas, usando entrega rápida como desempate, sem repetir o produto aberto. Todas as peças recomendadas podem ser pedidas.
- **Compartilhar**: Web Share quando disponível; fallback de cópia da mensagem/link e cópia manual se a área de transferência estiver bloqueada. Links localizam e abrem o detalhe; variantes de mesmo nome possuem links próprios.
- Favoritos, sacola e recentes usam respectivamente `evelinFavoritos`, `evelinSacola` e `evelinRecentes` no localStorage. A sacola guarda identificadores, tamanho, quantidade e a escolha de variação/foto/preço público; valores e imagens são revalidados contra o catálogo ao restaurar. Uma grade antiga incompatível é identificada como consulta de tamanho. Bloqueio de armazenamento permite continuar na sessão.

## Dados e interface

Os dados dos produtos ficam no JavaScript. Informações desconhecidas são representadas por `null`; referências internas não são exibidas nos cards. Os identificadores dos produtos anteriores foram preservados para manter favoritos, sacola e recentes já salvos.

**Todos os 442 produtos públicos podem ser comprados**, com tamanho quando conhecido, quantidade na sacola e pedido individual ou coletivo pelo WhatsApp. Todos possuem `disponivel: true`; esse campo fica reservado à permissão de compra, separada da entrega. Não há fluxo de reposição ou aviso de retorno nesta versão.

O campo independente `entregaRapida` define somente o benefício de entrega: **15 produtos** confirmados possuem `entregaRapida: true` e exibem o selo **ENTREGA RÁPIDA**; os **427 demais** possuem `entregaRapida: false`, continuam normalmente compráveis e não recebem selo de estado. Os filtros **Entrega rápida** e **Outros produtos** usam esse campo e contagens dinâmicas. Entrega rápida não altera preços nem novidades. Imagens continuam coloridas e itens salvos anteriormente na sacola são preservados, sem limpeza do localStorage. A confirmação do pedido e das condições de entrega acontece pelo atendimento; a página não representa estoque automático.

A seção **Como comprar** orienta o uso do catálogo, da sacola e do WhatsApp. O Instagram oficial é **[@evelinboutiquedelivery](https://www.instagram.com/evelinboutiquedelivery/)**, também acessível no cabeçalho, no contato e no rodapé.

Layout responsivo para desktop, tablet e celular; identidade rosada/bege, apresentação, novidades, categorias, catálogo, Sobre, Contato e footer preservados. Controles possuem labels, foco visível e ações por botões/links adequados.

## Tecnologias e estrutura

- `index.html`: estrutura, controles e painéis nativos.
- `style.css`: identidade visual, cards, painéis e responsividade.
- `script.js`: produtos, catálogo, filtros, ordenação, paginação, escolhas e WhatsApp.
- `assets/imagens/produtos/`: imagens utilizadas pelo catálogo.

## Publicação e manutenção

O nome oficial da loja é **Evelin Boutique Delivery** e seu domínio oficial é **[evelinboutiquedelivery.com.br](https://evelinboutiquedelivery.com.br/)**.

Projeto estático compatível com **GitHub Pages**, sem compilação do frontend. A arquitetura preparada publica um artefato explícito: código aprovado → testes → lista restrita de arquivos públicos → upload-pages-artifact → deploy-pages → domínio oficial. O workflow Publicar site restrito atende push em main, execução manual e chamada pelo atualizador semanal, sempre conferindo o commit atual de main, domínio e HTTPS.

Este fluxo exige **GitHub Actions** como origem em Settings → Pages → Source, preservando domínio e HTTPS. O preflight do workflow e do atualizador semanal recusa publicação por branch no modo legacy e não altera configurações remotas automaticamente. O arquivo _config.yml é uma proteção adicional de transição; a publicação usa exclusivamente o artefato restrito, sem executar Jekyll nem copiar a raiz.

O comando **npm run site:build** gera somente index.html, style.css, script.js, CNAME e assets efetivamente referenciados. Os testes verificam a lista final, integridade dos bytes e ausência de arquivos extras, dados internos, custos, segredos e caminhos pessoais. O workflow envia exatamente esse diretório, sem publicar a raiz. Ferramentas, testes e histórico operacional continuam no repositório para manutenção, excluídos da superfície HTTP. Consulte AGENTS.md antes de modificar o projeto.

## Atualização automática do catálogo

**Automação semanal ativa:** toda **sexta-feira às 14:05, 16:05 e 18:05**, no timezone **America/Sao_Paulo**, com cron `5 14,16,18 * * 5`. O workflow **Atualizar catálogo** (`.github/workflows/atualizar-catalogo.yml`) consulta o [catálogo público autorizado da Maria Amore](https://sites.google.com/view/mariaamorecatalogo/cat%C3%A1logo). A execução manual por `workflow_dispatch` continua disponível. O GitHub pode atrasar o início das execuções; o horário configurado não é garantia de início exato.

Somente o **último lote de lançamento confirmado** recebe NOVO. A mesma seleção alimenta a seção de novidades e o hero. Inclusões históricas não rotacionam lançamentos. As âncoras e os lotes anteriores permanecem no histórico para reconhecimento e deduplicação, sem manter badges antigos.

A âncora atual mantém os critérios de quórum, densidade e janela do detector. A alternativa histórica lote-2026-11-28 conserva seu requisito de pelo menos **12 das 14 identidades** corroboradas, densidade mínima de 80% e janela efetiva de até 16 itens. Magnific permanece outra alternativa original, sem recalibrar sua ordem silenciosamente. O fallback só pode confirmar o contexto e uma fronteira principal parcial segura; nunca oferece o lote principal conhecido como lançamento. Se nenhuma fronteira for segura, a execução é interrompida. Tipos explícitos, referências, fingerprints das imagens e metadados corroboram o reconhecimento. Nome igual ou imagem compartilhada, isoladamente, não comprovam a identidade de um produto. Legendas independentes que disputam uma foto nunca viram correspondência por proximidade. Quando a estrutura e os fingerprints permitem delimitar deterministicamente o grupo, a ambiguidade entra em quarentena: registros, variantes, códigos, fotos, preços e vínculos relacionados ficam intocados. Adições comprovadamente independentes podem prosseguir; operações destrutivas e restaurações ficam bloqueadas nesse ciclo. Se o escopo não puder ser isolado, a execução inteira continua sendo interrompida.

Com a fonte validada, uma execução com a âncora no topo informa **Nenhum produto novo encontrado**, preserva os lotes e não cria commit. Alterações e ambiguidades no histórico abaixo da fronteira não geram lançamentos. Um inventário compacto dos blocos já observados também impede tratar um bloco histórico reposicionado como lançamento. Esse fluxo não remove produtos antigos por ausência na fonte; Entrega rápida permanece uma classificação própria da loja. A rotina confere duas leituras HTTP contra o Chrome renderizado, incluindo visibilidade e ordem real; diferenças materiais ou instabilidade interrompem a execução. Uma quarentena isolável é informada explicitamente no resultado e não serve como prova de presença ou ausência. Semelhança nominal sozinha não amplia o grupo: a inclusão exige vínculo verificável ou candidato corroborado por descrição técnica e grade. O Chrome deve estar instalado (`CHROME_PATH` permite indicar seu executável).

Para apenas investigar a fonte, use `npm run catalogo:diagnosticar` ou `node scripts/atualizar-catalogo.mjs --diagnostico-fronteira`. Esse modo nunca cria lote ou altera dados/imagens do catálogo. Gera o relatório detalhado e capturas somente na pasta local ignorada, com comparação HTTP/Chrome e desktop/celular. Uma hipótese abaixo do quórum é identificada como não aprovada, sem autorizar cadastro.

Para executar manualmente, abra **GitHub → Actions → Atualizar catálogo → Run workflow**, selecionando `main`. Consulte o resultado, logs e `GITHUB_STEP_SUMMARY` nessa mesma área do GitHub Actions. A concorrência usa o grupo `atualizar-catalogo-main`, com `cancel-in-progress: false`, para impedir execuções simultâneas sem cancelar uma atualização em andamento. Se a âncora não for encontrada, a fonte estiver parcial, as duas leituras divergirem ou uma ambiguidade não puder ser isolada com segurança, a execução inteira é interrompida. A quarentena retira somente elementos comprovadamente dependentes do plano, sem adivinhar sua identidade. Para conferir localmente sem alterar dados, instale as ferramentas com `npm ci --ignore-scripts` e use `node scripts/atualizar-catalogo.mjs --dry-run`. Os testes são executados com `npm test`.

No fluxo publicado, somente um lançamento válido, com dados e imagens confirmados e todos os testes aprovados, permite criar commit, enviar a `origin/main` e chamar o workflow de **publicação do artefato restrito**, usando o hash do commit enviado. Sem lançamento, não há commit vazio, push, alteração do histórico ou rotação das novidades. O atualizador usa token temporário com escrita de conteúdo e leitura do Pages. O job separado de publicação usa leitura de conteúdo, escrita do Pages e id-token para o deploy oficial, sem PAT ou chaves gravadas. Não há alteração de domínio, DNS, HTTPS ou CNAME.

Para pausar as execuções automáticas e manuais, abra o menu do workflow no GitHub Actions e escolha **Disable workflow**. **Enable workflow** reativa os dois gatilhos existentes no arquivo. A automação não usa IA, API paga ou credenciais gravadas no repositório.

### Reconciliação do catálogo

A reconciliação compara o catálogo inteiro com os produtos públicos e o histórico para separar produtos presentes, ausentes, faltantes, ambíguos e restauráveis. **O workflow preserva a agenda semanal e executa os módulos de reconciliação antes da publicação restrita. Arquivamento automático permanece desabilitado.** As 16 retiradas controladas anteriores continuam preservadas e não habilitam retiradas futuras por suposição. Cores consolidadas preservam snapshots e links próprios no histórico, sem serem tratadas como ausências da fonte.

**Arquivamento automático desabilitado:** `reconciliation.automaticArchivingEnabled: false`. O registro periódico de observações também permanece desativado (`persistObservations: false`). O executor usa opções desabilitadas por padrão; o publicador exige autorização já existente no histórico anterior. Esses recursos permanecem desativados na execução do workflow.

O mapa persistente `sourceIdentities`, em `data/catalog-history.json`, cobre os 442 IDs e preserva as identidades arquivadas e consolidadas separadamente. Guarda referências, nomes conhecidos, descrições, grades, imagens-fonte, proveniência e memória temporal; não contém custos, URLs temporárias, cookies ou tokens. A correspondência global permite no máximo um dono para cada grupo da fonte. Fotografias compartilhadas entre peças de tipos diferentes permanecem separadas. Empates, conflitos e variantes não confirmadas ficam para revisão.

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

## Experiência de loja

A home usa fotografia do Vestido Carmita fornecida no catálogo, CTAs de novidades e catálogo, benefícios confirmados e seleção de Entrega rápida. A navegação mobile inclui atalhos de Início, Catálogo, Favoritos e Sacola. Filtros mobile ficam em modal nativo, mantendo chips removíveis. O detalhe apresenta tamanhos por botões e quantidade; a finalização segue pelo WhatsApp.

O atualizador tenta as três verificações de sexta, sem commit quando não há mudança. Grades só mudam com ocorrência e hash já vinculados, duas leituras concordantes e fora das pendências protegidas. Fotos/variantes não confirmadas continuam para revisão, sem cores inventadas. Arquivamento automático permanece desligado.

## Hero da coleção atual

Carrossel sem biblioteca, com até cinco fotografias existentes de produtos Novo, priorizando Vestidos/Conjuntos com preço e imagens exclusivas, por ordem do catálogo. Rotação a cada cinco segundos, com barras clicáveis que mostram o tempo restante, setas, teclado e swipe horizontal. A troca manual reinicia a barra. Foco visível por teclado, preferência por movimento reduzido, aba oculta ou hero fora da tela suspendem a rotação. Fotos revisadas têm a cor do tecido vinculada à identidade da peça e ao SHA-256 da imagem. O fundo usa essa cor diretamente. Textos e controles alternam entre preto e branco conforme o contraste, inclusive durante a transição. Para novas coleções, o fundo é escolhido quando duas áreas centrais da roupa concordam e se distinguem das laterais. Em caso de dúvida, usa-se um tom neutro. As paletas são exclusivamente visuais.
