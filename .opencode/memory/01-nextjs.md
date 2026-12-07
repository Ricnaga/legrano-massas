# Next.js

- **Versão atual:** 13.5.4 (fixa, sem `^`).
- **Alvo aprovado:** 16.x (fixar exato, ex. `16.5.1`).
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
"dev": "next dev",
"build": "next build",
"start": "next start"
```

Após o upgrade para Next 16, usar **Webpack** explicitamente:

```json
"dev": "next dev --webpack",
"build": "next build --webpack"
```

Motivo: o `@vanilla-extract/next-plugin` ainda tem suporte a Turbopack
experimental. O Webpack é o caminho estável.

## Config atual (`next.config.js`)

```js
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin');
const withVanillaExtract = createVanillaExtractPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withVanillaExtract(nextConfig);
```

## Checklist do upgrade para Next 16

1. `next lint` foi **removido** → trocar script para `eslint .` com flat config.
2. `dynamic(..., { ssr: false })` em Server Component quebra → criar wrapper
   client (`app/contexts/compose/ClientProviders.tsx`) e usar no `layout.tsx`.
3. `images.qualities` passou a ser obrigatório quando se usa `quality`:
   `images: { qualities: [75] }`.
4. `params`/`searchParams` de páginas são assíncronos (`await`).
5. Namespace global `JSX` removido no React 19 → usar `React.JSX`.
6. Plugin vanilla-extract 2.5.2 exige Next >= 16 e importa módulos internos do
   Next → manter `next` em versão exata.
7. Conferir `next/font` e `next/image` (novas props/limites).

## Referências

- `nextjs-patterns` (skill) — padrões e exemplos.
- `04-vanilla-extract.md` — integração de estilos.
- `05-testing.md` — `next/jest`.
