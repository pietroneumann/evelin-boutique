# Plano técnico da V3

Base de comparação: `f208f94d51961c257244d7a958154218fac92071`. O worktree `evelin-v3` está dentro de `verificacao/worktrees/`. A versão principal é a referência de produção.

- `index.html` contém a estrutura visual e os contratos de IDs, ARIA e eventos. `style.css` contém a identidade responsiva. O JavaScript concentra dados, regras de produto, preferências, navegação e renderização. A primeira migração mantém os contratos dos controles e reaproveita a lógica de compra, enquanto as novas rotas usam componentes Astro.
- O importador lê e modifica os arrays com Acorn. Os testes usam tanto o catálogo real quanto fixtures com arrays literais. Adaptar a fronteira de leitura e escrita para o JSON, mantendo os mesmos validadores e a compatibilidade com as fixtures. O histórico, as evidências, a quarentena e o mapa de identidade permanecem separados.
- O artefato V2 usa uma lista de arquivos permitidos. Para V3, Astro gera páginas e endpoints. Um empacotador copia somente entradas e imagens verificadas e audita o resultado. Nenhum diretório `public/` é copiado por padrão.
- A migração mantém IDs e slugs, aliases ativos e tombstones. As rotas oferecem navegação HTML e preservam o estado local da origem. O checkout segue pelo WhatsApp.
- Provar equivalência com o snapshot inicial, testar atualização isolada e comparar V2 e V3 localmente no mesmo Chrome. Manter os workflows, o Shadow Mode e os processos externos independentes.
