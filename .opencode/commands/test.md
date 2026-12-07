---
description: Roda testes com Vitest (watch, coverage ou arquivo específico).
agent: qa-engineer
---

Execute os testes do projeto com **Vitest**.

## Passos

1. Interpretar `$ARGUMENTS`:
   - Sem argumentos: rodar todos os testes uma vez → `pnpm test:run`
   - `--watch` ou `-w`: modo watch → `pnpm test`
   - `--coverage` ou `-c`: coverage → `pnpm coverage`
   - Caminho/arquivo: `pnpm vitest run <path>`
   - Nome de teste: `pnpm vitest run -t "<nome>"`
2. Executar o comando correspondente.
3. Atualizar snapshots somente com intenção explícita: `pnpm vitest run -u`.

## Saída esperada

- Resumo: X passaram, Y falharam.
- Em falhas: arquivo, nome do teste e erro.
- Com coverage: percentual por arquivo/branch.
- Sugerir próximos passos quando houver falha.

## Notas

- Nunca usar Jest, `npx jest` ou `react-scripts test`.
- Se não houver teste para o que mudou, sugerir onde criar.
- Antes de concluir, verificar se testes existentes quebraram.
