---
name: nextjs-patterns
description: Use when working with Next.js, App Router, Server Components, Client Components, routing, metadata, images, fonts, next/dynamic, or the app/ structure of Legrano. Trigger on keywords like "next", "app router", "server component", "client component", "layout", "page.tsx", "use client", "dynamic", "ssr", "webpack", "images", "next/font", "metadata", "route group".
---

# Next.js Patterns — Legrano

Projeto Next.js com **App Router** e vanilla-extract. A versão atual é 13.5.4;
o alvo aprovado é **Next 16 + React 19**, mantendo **Webpack** (`--webpack`)
porque o suporte a Turbopack no `@vanilla-extract/next-plugin` é experimental.

## Estrutura real do projeto

```text
app/
├── layout.tsx                 # root layout (Server Component)
├── (screen)/                  # route group de telas
│   ├── (home)/
│   │   ├── page.tsx
│   │   ├── page.css.ts
│   │   ├── home.test.tsx
│   │   └── hooks/useHome.ts
│   └── menu/
│       ├── page.tsx
│       └── _components/       # privado: fora do roteamento
├── shared/
│   ├── components/            # UI reutilizável (PascalCase)
│   ├── hooks/
│   ├── icons/
│   └── utils/
├── application/               # tema, env e setup de testes
└── contexts/                  # providers (compose, menu)
```

- `app/` fica na raiz do projeto (não há `src/`).
- Subpastas com `_` (`_components/`) não viram rota.
- Route groups `(...)` agrupam telas sem alterar a URL.
- Colocation: arquivo usado por uma rota fica na rota; usado por 2+ rotas sobe
  um nível; global vai para `app/shared`.

## Server vs Client Components

- `page.tsx` e `layout.tsx` são **Server Components** por padrão.
- `'use client'` vai na **folha interativa** (botão, drawer, tab, provider que
  usa estado/browser API), não no topo da página.
- Server Component não pode usar `useState`, `useEffect`, eventos ou
  `localStorage`/`window`.

```tsx
// app/shared/components/Drawer/Drawer.tsx
'use client';
import { useState } from 'react';

export function Drawer() {
  const [open, setOpen] = useState(false);
  return <button onClick={() => setOpen((v) => !v)}>Menu</button>;
}
```

### `next/dynamic` com `ssr: false`

`ssr: false` só é permitido dentro de **Client Component**. Se você precisar
desabilitar SSR no topo de uma página, crie um wrapper client:

```tsx
// app/contexts/compose/ClientProviders.tsx
'use client';
import dynamic from 'next/dynamic';

const Providers = dynamic(() => import('./index').then((m) => m.Providers), {
  ssr: false,
});

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
```

```tsx
// app/layout.tsx (Server Component)
import { ClientProviders } from './contexts/compose/ClientProviders';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
```

## Estilos com vanilla-extract

- Sempre em arquivo irmão `*.css.ts`, importado pelo componente.
- Tokens e animações vêm de `app/application/theme`.
- Não use Tailwind, CSS Modules, Styled Components ou `style` inline.
- Ver o skill `04-vanilla-extract` na memória para detalhes.

## Assets

- Imagens em `public/`, servidas a partir de `/`.
- Use `next/image` para imagens de conteúdo e `next/font` para fontes.
- **Next 16:** declare as qualidades permitidas em `next.config.js`:
  `images: { qualities: [75] }`. Sem isso, `quality` diferente do padrão falha.

## Metadata

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legrano Massas',
  description: 'Massas artesanais',
};
```

## Build e bundler

- **Manter Webpack** enquanto o plugin de vanilla-extract exigir:
  - `next dev --webpack`
  - `next build --webpack`
- `@vanilla-extract/next-plugin@2.5.2` importa módulos internos do Next;
  fixar `next` em versão exata (sem `^`).
- Não migrar para Turbopack até o suporte do vanilla-extract sair de
  experimental.

## Coisas que quebram no upgrade para Next 16

- `next lint` foi removido → usar `eslint .` com flat config.
- `dynamic(..., { ssr: false })` em Server Component → usar wrapper client.
- `images.qualities` passou a ser obrigatório quando se usa `quality`.
- `params`/`searchParams` de páginas são assíncronos (aguardar com `await`).

## Anti-patterns

- ❌ `'use client'` em `layout.tsx`/`page.tsx` sem necessidade.
- ❌ Acessar `localStorage` no topo de um módulo (quebra o build/SSR).
- ❌ Criar pasta `services/` ou `helpers/` sem necessidade; use `app/shared`.
- ❌ Duplicar componentes que já existem em `app/shared/components`.
