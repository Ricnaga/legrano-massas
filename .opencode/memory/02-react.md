# React

- **Versão atual:** 18.3.1 (`react`, `react-dom`).
- **Alvo aprovado:** 19.3.1 (junto com Next 16).
- Tipos: `@types/react` / `@types/react-dom` na mesma major.

## Server vs Client Components

- Páginas e layouts: Server Component.
- Interatividade (eventos, `useState`, `useEffect`, `localStorage`, `window`):
  Client Component com `'use client'` na folha.
- Providers que dependem de browser API devem ser carregados via wrapper client
  com `next/dynamic({ ssr: false })`.

## Estado

- Estado da mesma funcionalidade agrupado em **objeto fortemente tipado**
  (evitar vários `useState` soltos).
- Transições complexas: `useReducer` com `Action` como discriminated union,
  em arquivo dedicado (`use*.ts` ou `*.reducer.ts`).
- Providers atuais: `app/contexts/compose` e `app/contexts/menu`
  (`useMenuProvider`).

## Migração para React 19

- O namespace global `JSX` foi removido. Usar:
  - `React.JSX.Element` em vez de `JSX.Element`
  - `keyof React.JSX.IntrinsicElements` em vez de `keyof JSX.IntrinsicElements`
- Ocorrências atuais:
  - `app/contexts/compose/index.tsx`
  - `app/shared/hooks/useElement.ts`
- `ReactDOM.render`/`hydrate` antigos não são usados (App Router cuida disso).
- Revisar `ref` como prop e `forwardRef` (React 19 permite `ref` direto).

## Regras do projeto

- Props sempre tipadas; sem `any` sem justificativa.
- Não acessar `localStorage`/`window` no topo de módulo (quebra SSR/build).
  Ex.: o `initialState` do `useMenuProvider` deve ler o storage dentro de
  `useEffect`/lazy initializer no cliente.
- `key` estável em listas; não usar índice quando a ordem muda.
- Evitar `useEffect` para dado derivado; preferir cálculo no render.

## Referências

- `react-patterns` (skill) — composição, hooks, estado e render.
- `02-react.md` complementa `01-nextjs.md`.
