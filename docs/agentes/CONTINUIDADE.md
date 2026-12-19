# Continuidade entre agentes (Codex e Claude Code)

Este arquivo é o **resumo versionado** do projeto. O **registro operacional**, privado e entre branches, fica fora do repositório:

`C:\Users\pietr\Documents\Pietro_OS\continuidade\registro.jsonl`, escrito e lido por `continuidade.mjs` (mesma pasta).
Ele guarda, por tarefa: agente responsável, status, branch, worktree, commit, arquivos alterados, testes, bloqueios e próximo passo, com trava contra gravações simultâneas. Não duplique aqui o que está lá: este arquivo só aponta decisões duradouras do projeto.

## Comandos
```powershell
$c = 'C:\Users\pietr\Documents\Pietro_OS\continuidade\continuidade.mjs'
node $c listar                       # tarefas abertas (último estado de cada uma)
node $c historico --tarefa <id>      # todos os eventos de uma tarefa
node $c registrar --agente <codex|claude-code|pietro> --tarefa <id> --status <em-andamento|interrompida|transferida|bloqueada|concluida> `
     --branch <b> --worktree <caminho> --commit <sha> --arquivos "a,b" --testes "..." --bloqueios "..." --proximo "..."
```
`--status transferida` exige `--para <agente>`. O script recusa textos que pareçam credenciais.

## Versão do projeto (confirmar antes de trabalhar)
- Fonte: `docs/v3-operacao.md`, `docs/v3-plano.md`, `docs/v3-hospedagem.md`.
- Registro em 2026-12-19: `origin/main` = `d82237d` ("ordena plano de publicação de grade"), logo após `b79e55a` ("Promove Evelin V3.1 à produção"). A `main` local estava em `f208f94` (V2), 10 commits atrás. Confirme de novo com `git log origin/main -1` e `git fetch` (com autorização).
- Que a produção publicada seja a V3.1 **não está verificado**.

## Decisões duradouras
| Data | Decisão | Quem |
|---|---|---|
| 2026-12-19 | Continuidade operacional em `Pietro_OS\continuidade`; este arquivo mantém só o resumo versionado. | Pietro / Claude Code |
| 2026-12-19 | Início de tarefa exige leitura explícita de `AGENTS.md` e dos registros (o `@AGENTS.md` não é prova de carregamento). | Pietro |

## Estado atual
Preencha ao encerrar trabalhos relevantes (uma linha por tarefa aberta; detalhes ficam no registro operacional).
