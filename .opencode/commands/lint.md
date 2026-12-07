---
description: Roda lint, formatação e typecheck no projeto ou em um path específico.
agent: frontend-engineer
---

Execute as verificações de qualidade de código do Legrano.

## Passos

1. Rodar o linter: `pnpm lint` (ESLint flat config).
2. Rodar a checagem de formatação: `pnpm exec prettier --check .`
3. Rodar o typecheck: `pnpm typecheck`.
4. Se `$ARGUMENTS` tiver um path específico:
   - `pnpm exec eslint {path}`
   - `pnpm exec prettier --check {path}`
   - typecheck continua sendo no projeto inteiro (o `tsconfig` é único).

## Saída esperada

- Reportar erros com arquivo e linha.
- Sugerir a correção quando possível (não aplicar sem confirmar).
- Se tudo estiver limpo, responder: "Todas as verificações passaram."

## Notas

- Use sempre os scripts do `package.json` antes de chamar binários diretos.
- Não rode `--fix`/`--write` silenciosamente; isso é papel do lefthook no pre-commit.
- Se um passo falhar, reporte o erro e continue os próximos passos para dar o panorama completo.
