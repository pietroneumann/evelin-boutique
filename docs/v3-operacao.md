# Operação, métricas e próximos contratos da V3

## Eventos locais

O navegador emite `evelin:commerce` em `window`. O código atual não se conecta a serviços de analytics, não mantém fila de dados e não escreve os eventos no armazenamento local. O campo `item_id` é o slug público. As chaves existentes de favoritos e sacola continuam independentes.

| Evento | Quando ocorre | Campos adicionais |
|---|---|---|
| `view_item` | Detalhe estático inicializado ou modal aberto | `item_id` |
| `view_item_list` | Catálogo aberto pela primeira vez na página | `item_count`, categoria se selecionada |
| `select_item` | Cliente abre um item do catálogo | `item_id` |
| `add_to_cart` | Quantidade aceita na sacola | `item_id`, quantidade acrescentada |
| `remove_from_cart` | Linha removida | `item_id`, quantidade removida |
| `view_cart` | Sacola aberta | número de linhas |
| `whatsapp_click` | Clique válido no pedido individual, coletivo ou contato | canal e slug no individual |
| `share_product` | Início da ação de compartilhar | `item_id` |
| `search` | Busca com pausa de 400 ms | total de resultados |
| `select_category` | Categoria selecionada no catálogo | categoria |

Um adaptador futuro poderá mapear itens aos parâmetros do GA4 depois de definir consentimento, finalidade e retenção. Não repassar termos livres, URLs com query, telefone, dados de cliente, mensagens de WhatsApp, cookies de identificação ou dados do `localStorage`. Um clique no WhatsApp mede intenção de contato. Para uma venda confirmada será necessário um sinal autorizado do sistema de pedidos.

## Atualizador e detector em homologação

1. O processo atual confirma duas leituras da fonte Maria Amore, aplica fronteira, identidade e quarentena, e valida planos antes de gravar. Nas configurações estruturadas, altera `data/storefront.json`, histórico interno e apenas as imagens finais autorizadas. As fixtures cobrem idempotência, dados parciais, proteção contra arquivamento indevido, grades, alias e preservação de IDs.
2. O detector deve entregar evidência por ocorrência e por leitura, incluindo identidade proposta, referência quando comprovada, grade, fingerprint, hash da foto original e motivo de quarentena. O resultado de sombra é uma entrada para conferência. Nenhum consumidor deve tratar o SHA do WebP derivado como identidade comercial.
3. A prova de integração pendente exige o artefato de homologação e fixture compartilhada. Comparar as saídas do detector e do fluxo atual para mesmo produto, homônimo e variante, grade alterada, imagem nova, ausência parcial, leitura instável, alias e item em quarentena. Repetir o mesmo lote para demonstrar idempotência. Comparar dados e hashes antes e depois. A ferramenta de sombra não grava no catálogo nem dispara a publicação.
4. O Astro recebe apenas os dados liberados. O build gera os WebP por conteúdo e se reprovar deixa intacto o artefato aprovado. Manter manifesto e build anterior junto à última revisão autorizada. Ao reconciliar a primeira futura versão publicada, fixar um novo snapshot aprovado antes de trocar a referência do teste de equivalência.

## SEO e Google Merchant Center

Os metadados preservam os nomes da loja e dos produtos. Cadastros homônimos usam o sufixo já existente no slug para diferenciar títulos. A página de categoria apresenta orientação própria. As menções a plus size são links para cadastros que usam esse nome explicitamente. A busca e as descrições não atribuem moda modesta ou evangélica a peças sem evidência de classificação.

Depois da publicação, conferir canônicos e inspeção de URLs no Search Console e enviar o sitemap. Para Merchant Center, só planejar feed depois de confirmar que o cliente pode comprar diretamente na loja, além de disponibilidade real, preços em BRL, imagens, identificadores aplicáveis, frete, devoluções, pagamentos e dados de contato. O catálogo de orçamento via WhatsApp e os produtos com preço a consultar não atendem a esse fluxo por si. Agrupar variantes por modelo apenas após confirmar as opções e a disponibilidade de cada item. [Dados de produto](https://support.google.com/merchants/answer/7052112) · [Requisitos do Merchant Center](https://support.google.com/merchants/answer/12756116) · [Dados estruturados Product](https://developers.google.com/search/docs/appearance/structured-data/product-snippet).

## Comércio nacional

Antes da expansão, definir transportadoras, origem e regiões atendidas, política de retorno, tributos, estoque, dados legais, termos de venda e responsabilidade por atendimento. Uma fase futura pode começar com cálculo de frete por CEP e estado de estoque com fonte definida. Depois, usar integração de pagamento hospedada com Pix e cartão, webhooks idempotentes e uma base transacional de pedidos. Em seguida, integrar rastreamento, painel, cadastro com consentimento, CRM e Google Shopping conforme necessidade. Dados de contato, autorização de pedidos e informações de cobrança ficam separados da camada estática.
