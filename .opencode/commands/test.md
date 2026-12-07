---
description: Roda os testes Jest com opções de watch, coverage e path.
agent: frontend-engineer
---

Execute os testes do Legrano (Jest + React Testing Library).

## Passos

1. Interpretar `$ARGUMENTS`:
   - Sem argumentos: `pnpm test --ci` (uma execução).
   - `--watch`: `pnpm test --watch`.
   - `--coverage`: `pnpm test --coverage`.
   - `--update`/`-u`: `pnpm test -u` (snapshots).
   - Path ou nome de arquivo: `pnpm test {path}`.
2. Executar o comando correspondente.
3. Reportar o resultado.

## Saída esperada

- Resumo: quantos testes passaram/falharam.
- Em caso de falha: arquivo, nome do teste e erro.
- Com `--coverage`: percentual por arquivo e branch (diretório `.coverage`).
- Se um snapshot mudou, explicar o diff antes de sugerir `-u`.

## Notas

- Existe apenas um teste de snapshot em `app/(screen)/(home)/home.test.tsx`; use `-u` somente após revisar a mudança visual.
- Não use `yarn` em nenhuma hipótese — o gerenciador é `pnpm`.
- Se não houver teste para o que mudou, sugerir onde criar seguindo o skill `frontend-testing-strategy`.
