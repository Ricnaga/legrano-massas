# Next.js

- **Versão atual:** 16.5.1 (fixa, sem `^`) com **Webpack**.
- App Router com `app/` na raiz (não há `src/`).

## Estrutura

```text
app/
├── layout.tsx               # root layout (Server Component)
├── (screen)/                # route groups de telas
│   ├── (home)/page.tsx
│   └── menu/_components/    # privado (não vira rota)
├── shared/{components,hooks,icons,utils}
├── application/{theme,test,data}
└── contexts/{compose,menu}
```

- `page.tsx`/`layout.tsx` são Server Components por padrão.
- `'use client'` apenas nas folhas interativas (evento, state, effect, browser
  API), nunca no topo da página.
- `next/dynamic({ ssr: false })` **só** dentro de Client Component.

## Scripts

```json
"dev": "next dev --webpack",
"build": "next build --webpack",
"start": "next start"
```

Motivo do `--webpack`: o `@vanilla-extract/next-plugin` 2.5.2 ainda depende do
Webpack; o suporte a Turbopack é experimental. O build (`pnpm build`) valida o
caminho Webpack.

`next lint` foi **removido** no Next 16: o lint roda direto pelo ESLint
(`pnpm lint` → `eslint .`). O `next build` não roda mais lint.

## Config atual (`next.config.js`)

```js
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin');
const withVanillaExtract = createVanillaExtractPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75],
  },
};

module.exports = withVanillaExtract(nextConfig);
```

- `images.qualities` explícito: no Next 16 o default é só `[75]`; valores fora
  da lista são coagidos e `/_next/image` com `q` não suportado retorna `400`.

## Migração para Next 16 (concluída)

1. `next lint` removido → `eslint .` com flat config (`eslint.config.mjs`).
2. `dynamic(..., { ssr: false })` em Server Component quebra → wrapper client
   `app/contexts/compose/ClientProviders.tsx` usado no `layout.tsx`.
3. `images.qualities` declarado em `next.config.js`.
4. `params`/`searchParams` de páginas são assíncronos (`await`) — sem uso no
   projeto hoje.
5. Namespace global `JSX` removido no React 19 → `import type { JSX } from
'react'`.
6. Plugin vanilla-extract 2.5.2 exige Next >= 16 e importa módulos internos do
   Next → `next` fixado em `16.5.1`.
7. `next build` ajustou o `tsconfig.json` (`jsx: react-jsx`, include de
   `.next/dev/types/**/*.ts`).
8. `next dev`/`next build` reescrevem blocos `nextjs-agent-rules` no
   `AGENTS.md`; manter o bloco commitado para não sujar a árvore.

## Referências

- `nextjs-patterns` (skill) — padrões e exemplos.
- `04-vanilla-extract.md` — integração de estilos.
- `05-testing.md` — `next/jest`.
