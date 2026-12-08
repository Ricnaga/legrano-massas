# Legrano — Memória do projeto

App de cardápio da **Legrano Massas**: Next.js (App Router), React, TypeScript e
vanilla-extract. Conteúdo estático, sem backend/banco/auth.

## Stack atual

| Camada          | Tecnologia                                        | Versão                 |
| --------------- | ------------------------------------------------- | ---------------------- |
| Framework       | Next.js (App Router, Webpack)                     | 16.5.1                 |
| UI              | React / React DOM                                 | 19.3.1                 |
| Linguagem       | TypeScript (strict)                               | 5.9.3                  |
| Estilos         | vanilla-extract (`css`, `recipes`, `next-plugin`) | 1.21.3 / 0.5.7 / 2.5.2 |
| Testes          | Jest + React Testing Library                      | 30.5.2 / 16.3.3        |
| Lint            | ESLint + `eslint-config-next`                     | 10.16.0 / 16.5.1       |
| Formatação      | Prettier                                          | 3.10.2                 |
| Git hooks       | lefthook (substituiu husky + lint-staged)         | 2.3.2                  |
| Commits         | commitlint + commitizen                           | 18.6.1 / 4.3.0         |
| Package manager | pnpm                                              | 11.28.2 (lockfile v9)  |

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
pnpm test -u    # atualizar snapshots
pnpm commit        # commitizen
```

## Estrutura

```text
app/
├── layout.tsx          # root layout
├── (screen)/           # telas (route group)
├── shared/             # componentes, hooks, ícones, utils
├── application/        # tema (vanilla-extract), env, setup de testes
└── contexts/           # providers: compose, menu
```

Aliases: `@/*` (raiz), `@/components` (`app/shared/components/index.ts`),
`@/icons` (`app/shared/icons/index.ts`).

## Mapa da memória

| Arquivo                 | Assunto                                                 |
| ----------------------- | ------------------------------------------------------- |
| `01-nextjs.md`          | Next.js, App Router, build com Webpack, upgrade para 16 |
| `02-react.md`           | React 18 → 19, Server/Client Components, estado         |
| `03-typescript.md`      | TS strict, `target`, `paths`, upgrade para 5.9          |
| `04-vanilla-extract.md` | Tema, recipes, `*.css.ts`, plugin e Jest                |
| `05-testing.md`         | Jest + RTL, snapshot, coverage, migração para Jest 30   |
| `06-lint-format.md`     | ESLint + Prettier e decisão contra Biome/oxlint         |
| `07-git-hooks.md`       | lefthook, commitlint e commitizen                       |
| `08-ci-cd.md`           | GitHub Actions, Vercel, Node e pnpm                     |
| `09-package-manager.md` | pnpm, engines, `.env` e storage key                     |
| `10-decisions.md`       | ADRs e plano de upgrade aprovado                        |

## Regras rápidas

- Gerenciador de pacotes: **pnpm**, sempre.
- Estilos: **vanilla-extract**, nunca Tailwind/CSS Modules/Styled Components.
- App Router: `'use client'` só na folha interativa.
- Não commitar `.env`, chaves ou secrets.
- Antes de criar algo, verificar `app/shared` (skill `codebase-audit`).
- Mudou UI? Rodar `pnpm typecheck`, `pnpm lint` e `pnpm test`.
