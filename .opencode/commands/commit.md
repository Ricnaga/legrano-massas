---
description: Commita alterações em pt-BR seguindo Conventional Commits.
---

Faça o commit das alterações seguindo estas regras:

1. **Idioma**: português brasileiro.
2. **Conventional Commits**: use os tipos aceitos pelo `commitlint.config.js`:
   `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`,
   `improvement`, `enhancement`, `revert`, `style`, `test`, `release`, `deps`.
3. **Separe por contexto**: cada contexto (componente, página, hook, CI, etc.)
   deve ser um commit separado.
4. **Commits atômicos**: um commit contém apenas alterações do mesmo contexto.
5. **Escopo**: quando aplicável, indique o módulo afetado, ex.:
   `feat(menu):`, `fix(home):`, `ci(vercel):`.
6. **Formatação**: subject com no máximo 72 caracteres; corpo separado por linha
   em branco, com até 100 caracteres por linha.
7. **Arquivos sensíveis**: nunca commitar `.env`, `*.key`, `*.pem`,
   `*credentials*`, `*secret*`.
8. **Hooks**: o lefthook roda ESLint + Prettier nos arquivos staged e o
   commitlint na mensagem. Não pule com `--no-verify` sem motivo forte.

Antes de commitar, analise as alterações com `git status` e `git diff` para
entender o que mudou e agrupar por contexto.
