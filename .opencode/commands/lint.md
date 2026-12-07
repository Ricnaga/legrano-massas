---
description: Roda lint/format (Biome) e typecheck no projeto ou diretório especificado.
agent: frontend-engineer
---

Execute as verificações de qualidade de código do projeto.

## Passos

1. Confirmar o gerenciador: **pnpm** (se houver dúvida, ler `packageManager` do `package.json`).
2. Rodar Biome (lint + formatação + imports): `pnpm lint` → `biome check .`
3. Rodar typecheck: `pnpm typecheck` → `tsc --noEmit`
4. Se `$ARGUMENTS` tiver um path específico, restringir as verificações a esse path:
   ```bash
   pnpm biome check <path>
   pnpm tsc --noEmit   # typecheck é sempre do projeto inteiro
   ```

## Saída esperada

- Reportar erros com arquivo e linha.
- Sugerir a correção (ou aplicar `pnpm lint:fix` quando o usuário pedir).
- Se tudo estiver limpo, confirmar: "Todas as verificações passaram".

## Notas

- Não rodar `--write` no CI; localmente, `pnpm lint:fix`/`pnpm format` são permitidos.
- Se um passo falhar, reportar o erro e continuar com os próximos.
- Não usar ESLint, Prettier, npm ou yarn.
