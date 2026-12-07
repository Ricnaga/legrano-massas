---
description: Commita alterações em pt-BR com Conventional Commits, após rodar as checagens do projeto.
---

Faça o commit das alterações seguindo estas regras:

1. **Idioma**: tudo em português brasileiro.
2. **Conventional Commits**: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`, `style:`, `perf:`.
3. **Separe por contextos**: cada contexto (componente, página, hook, config) em um commit atômico.
4. **Escopo**: quando útil, indique o módulo — ex.: `feat(cart):`, `fix(topbar):`, `chore(ci):`.
5. **Formatação**: subject ≤ 72 caracteres; corpo separado por linha em branco, ≤ 100 caracteres por linha.
6. **Arquivos sensíveis**: nunca commitar `.env`, `*.key`, `*.pem`, `*credentials*`, `*secret*`.
7. **Checagens obrigatórias antes de commitar**:
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test:run
   ```
   O lefthook já roda Biome nos arquivos staged; se algo falhar, corrija antes de continuar.
8. **Gerenciador**: use **pnpm** (nunca `npm`/`yarn`).

Antes de commitar, analise `git status` e `git diff` para agrupar as alterações por contexto.
