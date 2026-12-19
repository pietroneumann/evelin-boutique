@AGENTS.md

## Claude Code

Agente complementar ao Codex neste projeto. As regras do projeto estão em `AGENTS.md` e valem integralmente aqui.

### Início obrigatório de tarefa (não dependa só do `@AGENTS.md`)
1. Leia explicitamente `AGENTS.md`.
2. Leia `docs/agentes/CONTINUIDADE.md` e `docs/agentes/TRANSFERENCIA.md`.
3. Consulte o registro local compartilhado: `node C:\Users\pietr\Documents\Pietro_OS\continuidade\continuidade.mjs listar`.
4. Rode `git status`, `git branch --show-current` e `git worktree list`. Se houver alterações que não são suas, pare e pergunte.
5. Confirme a versão do projeto (V2 estática ou V3 Astro) antes de desenvolver: veja `docs/v3-operacao.md` e compare `main` com `origin/main`.
6. Registre o início: `... continuidade.mjs registrar --agente claude-code --tarefa <id> --status em-andamento --branch <b> --worktree <caminho>`.

### Regras
- Trabalhe em branch `claude/<assunto>`, de preferência em worktree própria. Nunca edite a `main` nem uma worktree em uso pelo Codex.
- Sem commit, push, deploy ou alteração de workflows e agendamentos sem autorização explícita.
- "Dubious ownership": pare e informe. Não use `safe.directory` global.
- Skills `evelin-catalogo` e `evelin-design`: somente para tarefas da Evelin Boutique Delivery.
- Ao encerrar ou transferir, siga `docs/agentes/TRANSFERENCIA.md`.
