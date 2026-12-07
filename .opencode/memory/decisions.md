# Decisões (ADRs)

Registro curto das decisões de modernização. Cada uma tem contexto, decisão e consequência.

## ADR-001 — Vite no lugar de CRA + Next.js

- **Contexto:** SPA estática, 2 rotas, carrinho em `localStorage`, deploy na Netlify. CRA está em manutenção; CRACO adiciona camada.
- **Decisão:** migrar para **Vite 8** + `@vitejs/plugin-react`.
- **Consequência:** build rápido, config explícita, HTML na raiz, env via `import.meta.env`. Next.js foi descartado (SSR desnecessário; existe branch `feature/nextjs` separada).

## ADR-002 — Tailwind 4 + Base UI no lugar de MUI 5

- **Contexto:** MUI 5 + Emotion + Popper + `react-transition-group`. Migrar para MUI 9 exigiria breaking changes (Grid) e manteria o peso.
- **Decisão:** **Tailwind CSS 4** (CSS-first, `@theme`) + **Base UI 1.9** (headless) + `lucide-react`.
- **Consequência:** visual sob controle, ~9 pacotes no lugar de todo o stack MUI, sem `styled()`/`sx`. Mais CSS escrito à mão. Base UI é dependência normal (não gera pasta como shadcn).

## ADR-003 — React Router 7

- **Contexto:** app usa React Router 6; `TopbarNav` usa `href` e provoca full reload.
- **Decisão:** **React Router 7 (library mode)**.
- **Consequência:** migração mínima; corrigir navegação para `Link`. TanStack Router fica para quando houver params/search/loaders tipados.

## ADR-004 — Manter `useReducer` + Context

- **Contexto:** carrinho com 4 ações (`ADD_TO_CART`, `ADD_AMOUNT`, `REMOVE_FROM_CART`, `CLEAR_CART`).
- **Decisão:** **manter** `useReducer` + Context, corrigindo pureza e `localStorage.clear()`.
- **Consequência:** zero dependências de estado, reducer testável. Zustand vira opção só se o estado crescer.

## ADR-005 — Biome + lefthook

- **Contexto:** ESLint 8 + Prettier 2 + Husky 8 + lint-staged 13 (quatro ferramentas, configs separadas).
- **Decisão:** **Biome 2** (lint + format + imports) e **lefthook 2** (hooks).
- **Consequência:** um binário para lint/format e um para hooks; tipos seguem no `tsc`. Sem dependência da API JS do TypeScript (compatível com TS 7).

## ADR-006 — pnpm + Node 24

- **Contexto:** `yarn.lock`/Yarn 1 e CI em Node 16.
- **Decisão:** **pnpm** (`packageManager`, `corepack enable`) e **Node 24** no CI e na Netlify.
- **Consequência:** instalação determinística (`pnpm-lock.yaml`), cache no CI; `yarn.lock` removido.

## ADR-007 — TypeScript 7 (nativo)

- **Contexto:** TS 7 é o `latest` estável; compilador nativo (Go).
- **Decisão:** usar **TypeScript 7** com `tsc -b`/`tsc --noEmit`.
- **Consequência:** type-check rápido. Não usar ferramentas dependentes da API JS do compilador (`ts-jest`, typescript-eslint type-aware). Editor pode precisar apontar para a versão do workspace.

## ADR-008 — Execução em fases

- **Contexto:** migração toca build, testes, lint, UI e framework.
- **Decisão:** PRs por fase, cada um verde:
  1. `.opencode` + memória
  2. fundação Vite/Vitest/Biome/lefthook/CI (UI ainda MUI)
  3. UI Tailwind + Base UI (remove MUI)
  4. React 19 + Router 7
  5. README, limpeza e opcionais
- **Consequência:** falhas ficam isoladas por fase; rollback simples.
