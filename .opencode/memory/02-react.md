# React

- **Versão atual:** 19.3.1 (`react`, `react-dom`).
- Tipos: `@types/react` / `@types/react-dom` na mesma major (19.3.x).

## Server vs Client Components

- Páginas e layouts: Server Component.
- Interatividade (eventos, `useState`, `useEffect`, `localStorage`, `window`):
  Client Component com `'use client'` na folha.
- Providers que dependem de browser API são carregados via wrapper client
  (`app/contexts/compose/ClientProviders.tsx`) com `next/dynamic({ ssr: false })`.

## Estado

- Estado da mesma funcionalidade agrupado em **objeto fortemente tipado**
  (evitar vários `useState` soltos).
- Transições complexas: `useReducer` com `Action` como discriminated union,
  em arquivo dedicado (`use*.ts` ou `*.reducer.ts`).
- Providers atuais: `app/contexts/compose` e `app/contexts/menu`
  (`useMenuProvider`).

## React 19

- O namespace global `JSX` foi removido. Usar:
  - `import type { JSX } from 'react'` e `JSX.Element`
  - `keyof React.JSX.IntrinsicElements` quando necessário
- Ocorrências já ajustadas:
  - `app/contexts/compose/index.tsx`
  - `app/shared/hooks/useElement.ts`
- `ReactDOM.render`/`hydrate` antigos não são usados (App Router cuida disso).
- `ref` pode ser passado como prop; `forwardRef` não é obrigatório.

## Regras do projeto

- Props sempre tipadas; sem `any` sem justificativa.
- Não acessar `localStorage`/`window` no topo de módulo (quebra SSR/build).
  Ex.: o `useMenuProvider` resolve o estado inicial via lazy initializer que
  checa `typeof window === 'undefined'`.
- `key` estável em listas; não usar índice nem `Math.random()`.
- Evitar `useEffect` para dado derivado; preferir cálculo no render.

## Referências

- `react-patterns` (skill) — composição, hooks, estado e render.
- `02-react.md` complementa `01-nextjs.md`.
