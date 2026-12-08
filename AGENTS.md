# AGENTS.md — Legrano Massas

Site de cardápio da Legrano Massas. Next.js (App Router) + React + TypeScript +
vanilla-extract, com testes em Jest + React Testing Library. Sem backend, banco
ou autenticação.

## Comandos

```bash
pnpm dev           # next dev --webpack
pnpm build         # next build --webpack
pnpm start         # next start
pnpm lint          # eslint .
pnpm lint:fix      # eslint . --fix
pnpm typecheck     # tsc --noEmit
pnpm test          # jest
pnpm test --watch
pnpm test --coverage
pnpm test -u    # atualizar snapshots (revisar o diff!)
pnpm commit        # commitizen
```

Gerenciador de pacotes: **pnpm** (nunca npm/yarn).

## Estrutura

```text
app/
├── layout.tsx          # root layout (Server Component)
├── (screen)/           # telas por route group
├── shared/             # components, hooks, icons, utils
├── application/        # theme (vanilla-extract), env, test setup
└── contexts/           # providers: compose, menu
```

Aliases: `@/*` (raiz), `@/components`, `@/icons`.

## Convenções

- **Estilos:** sempre vanilla-extract em `*.css.ts`. Nunca Tailwind, CSS
  Modules, Styled Components ou `style` inline.
- **Server/Client:** `'use client'` só na folha interativa (evento, state,
  effect, browser API). `next/dynamic({ ssr: false })` só em Client Component.
- **State:** estado de uma funcionalidade em objeto tipado; transições
  complexas com `useReducer` + discriminated union.
- **TypeScript:** estrito; sem `any` sem justificativa; sem `as` para esconder
  erro de tipo.
- **Reuso:** antes de criar componente/hook/util, verifique `app/shared`.
- **Nomes:** componentes em `PascalCase`; arquivos de convenção do App Router
  em minúsculo; estilos no arquivo irmão `*.css.ts`.

## Regras

- Nunca commitar `.env`, chaves, tokens ou secrets.
- Só o escopo de DevOps altera `.github/`, Vercel ou variáveis de ambiente.
- Não adicionar dependências sem necessidade real.
- Não rodar `prettier --write`/`lint --fix` no CI.
- Commits em pt-BR, Conventional Commits (ver `commitlint.config.js`).

## Verificação antes de finalizar

1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm test`
4. Revisar snapshots alterados intencionalmente.

## Memória do projeto

Detalhes de stack, versões, decisões e comandos em
[`.opencode/memory/`](.opencode/memory/00-index.md):

- `01-nextjs.md`, `02-react.md`, `03-typescript.md`, `04-vanilla-extract.md`
- `05-testing.md`, `06-lint-format.md`, `07-git-hooks.md`
- `08-ci-cd.md`, `09-package-manager.md`, `10-decisions.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
