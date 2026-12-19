# Iniciar, interromper e transferir tarefas (Codex ⇄ Claude Code)

`$c = 'C:\Users\pietr\Documents\Pietro_OS\continuidade\continuidade.mjs'`

## Iniciar
1. Leia `AGENTS.md`, este diretório e `node $c listar`. Se a tarefa já existe com outro agente em `em-andamento`, não a retome: peça a Pietro ou aguarde a transferência.
2. `git status`, `git branch --show-current`, `git worktree list`. Alterações que não são suas: pare e pergunte.
3. Confirme a versão do projeto (V2 ou V3) em `docs/v3-operacao.md` e comparando `main` com `origin/main`. Não presuma que nomes como "final" ou "premium" indicam a versão publicada.
4. Crie branch/worktree próprias: `codex/<assunto>` ou `claude/<assunto>`, a partir da base confirmada.
5. `node $c registrar --agente <eu> --tarefa <id> --status em-andamento --branch <b> --worktree <caminho> --commit <sha>`.

## Interromper
1. Deixe a árvore limpa ou descreva o que está pendente.
2. `node $c registrar ... --status interrompida --arquivos "..." --testes "..." --bloqueios "..." --proximo "..."`.

## Transferir
1. Quem sai registra `--status transferida --para <outro-agente>` com arquivos alterados, testes e próximo passo.
2. Quem entra roda `node $c historico --tarefa <id>`, confere branch e worktree e registra `em-andamento` com o seu agente.
3. Mesma branch **nunca** com dois agentes ao mesmo tempo. Se o outro agente precisa continuar, ele usa a mesma branch só depois da transferência registrada.

## Concluir
`--status concluida`. Se houve mudança duradoura, adicione uma linha em "Decisões duradouras" de `CONTINUIDADE.md`.

## Prevenção de conflitos
- Um agente por branch/worktree; nunca editar a `main`.
- Pontos de colisão: `script.js`, `style.css`, `data/catalog-history.json`, `src/`. Avise no `--proximo` ou `--bloqueios` antes de editar.
- Sem alterações em `.github/workflows/` nem em agendamentos sem autorização.
- Sem commit, push ou deploy sem autorização de Pietro.
- "Dubious ownership": pare e informe; não use `safe.directory` global.

## Reversão da integração
- Worktree e branch: `git worktree remove <caminho>` e `git branch -D claude/integracao-agentes` (só após confirmar que nada foi commitado).
- Registro local: apague `registro.jsonl` e `continuidade.mjs` em `Pietro_OS\continuidade` (somente com confirmação).
- `~\.claude\CLAUDE.md`: apague o arquivo (não havia versão anterior). Skills: `cmd /c rmdir "C:\Users\pietr\.claude\skills\<nome>"` (nunca `Remove-Item` na junction).
