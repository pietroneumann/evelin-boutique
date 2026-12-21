# Operacao semanal do atualizador

O atualizador da Evelin opera em `revisao_manual`. Ele coleta e compara a fonte Maria Amore, mas nao altera o catalogo publicado.

## Fluxo de sexta-feira

1. O workflow agendado executa a coleta e as leituras de validacao.
2. O sistema compara a fonte com a baseline e gera o relatorio semanal.
3. O GitHub Actions publica o artifact com os arquivos Markdown, JSON e CSV.
4. Pietro OS consulta o artifact e revisa produtos novos, ausentes, alteracoes, duplicidades e situacoes nao confirmadas.
5. Pietro decide o que entra, sai ou permanece.
6. Somente depois da aprovacao humana o Codex pode preparar alteracoes especificas e explicitamente autorizadas.
7. Uma nova validacao deve passar antes de qualquer publicacao autorizada.

## Guardas

Queda suspeita de quantidade, falha de coleta, leitura incompleta, divergencia ou ambiguidade mantem a decisao como `revisao_manual`. Nesses casos, a ultima versao valida do catalogo permanece intacta. O workflow nao remove, arquiva, altera, commita ou publica produtos.

## Reversao

Se uma alteracao for aprovada e publicada futuramente, a reversao deve usar o commit anterior validado, preservando o historico. Nao usar reset destrutivo; interromper a publicacao e restaurar somente apos confirmar o SHA anterior e os checks correspondentes.
