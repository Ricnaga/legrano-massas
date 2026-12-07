<div align="center">
  <img src="./cover.png" alt="Legrano no desktop" />
  <img src="./mobile.png" alt="Legrano no mobile" />
</div>

<div align="center">

# Legrano | Culinária artesanal

Catálogo de massas artesanais com carrinho local e pedido via WhatsApp.

</div>

## Sobre

SPA estática com duas páginas:

| Rota    | Conteúdo                                                      |
| ------- | ------------------------------------------------------------- |
| `/`     | Logo, apresentação e contatos (Instagram, Facebook, WhatsApp) |
| `/menu` | Cardápio por categoria + carrinho e resumo do pedido          |

Não há backend, autenticação ou pagamento. O checkout monta uma mensagem com itens,
quantidades e total e abre o WhatsApp (`wa.me`).

Demonstração: [legranomassas.netlify.app](https://legranomassas.netlify.app/)

## Stack

| Camada           | Tecnologia                                | Versão |
| ---------------- | ----------------------------------------- | ------ |
| Build            | Vite + `@vitejs/plugin-react`             | 8.x    |
| UI               | React + React DOM                         | 19.x   |
| Linguagem        | TypeScript (nativo)                       | 7.0.x  |
| Rotas            | React Router (library mode)               | 7.x    |
| Estilo           | Tailwind CSS + `@tailwindcss/vite`        | 4.x    |
| Comportamento UI | Base UI (`@base-ui/react`)                | 1.9.x  |
| Ícones           | `lucide-react`                            | 1.x    |
| Estado           | `useReducer` + Context + `localStorage`   | —      |
| Testes           | Vitest + `@testing-library/react` + jsdom | 5.x    |
| Lint/format      | Biome                                     | 2.x    |
| Git hooks        | lefthook                                  | 2.x    |
| Pacotes          | pnpm                                      | 11.x   |
| Runtime          | Node                                      | 24.x   |
| Deploy           | Netlify (SPA, `dist/`)                    | —      |

## Requisitos

- **Node.js 24**
- **pnpm 11** (`corepack enable`)

## Como rodar

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm dev
```

A aplicação fica disponível em <http://localhost:5173>.

## Scripts

| Comando           | Descrição                                    |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Servidor de desenvolvimento (Vite)           |
| `pnpm build`      | Typecheck + build de produção em `dist/`     |
| `pnpm preview`    | Preview do build de produção                 |
| `pnpm typecheck`  | `tsc --noEmit`                               |
| `pnpm lint`       | Biome check (lint + format + imports)        |
| `pnpm lint:fix`   | Biome check com correções automáticas        |
| `pnpm format`     | Biome format                                 |
| `pnpm test`       | Vitest em watch                              |
| `pnpm test:run`   | Vitest uma vez                               |
| `pnpm coverage`   | Vitest com coverage (provider v8)            |
| `pnpm prepare`    | Instala os hooks do lefthook                 |

## Estrutura

```text
src/
├── application/
│   ├── menu/          # MenuProvider, reducer, categorias e storage
│   ├── routes/        # React Router e lazy da página de menu
│   └── test/          # setup e helpers de teste
├── pages/             # Home e Menu (componentes locais)
├── shared/            # Topbar, ícones e utils
├── assets/
├── App.tsx
├── main.tsx
└── index.css          # Tailwind (@import + @theme)
```

## Como funciona

- O cardápio vem de `src/application/menu/menuReducer/categories/`.
- `MenuProvider` mantém o estado com `useReducer`; o reducer é puro.
- A persistência do carrinho fica no provider (`useEffect`) e usa a chave
  `VITE_STORAGE_KEY`. Um storage corrompido é ignorado e o estado volta às
  categorias padrão.
- A `Topbar` abre o carrinho em um `Drawer` do Base UI e monta o texto do
  pedido para o WhatsApp.
- Navegação interna usa `Link`/`NavLink` do React Router, sem recarregar a página.

## Qualidade

- Biome roda no pre-commit via lefthook; `typecheck` e testes rodam no pre-push.
- O CI (`.github/workflows/pull-request.yml`) executa lint, typecheck, testes e
  build em cada PR e push na `main`.
- Testes ficam ao lado do alvo (`*.test.ts`, `*.test.tsx`) e usam Testing Library.

## Deploy

Hospedado na **Netlify**:

- Build: `pnpm build`
- Publish: `dist/`
- Redirect SPA: `/* → /index.html` (status 200)
- Node: 24 (definido em `netlify.toml`)

## Variáveis de ambiente

| Variável           | Descrição                              |
| ------------------ | -------------------------------------- |
| `VITE_STORAGE_KEY` | Chave do carrinho no `localStorage`    |

Use `.env.example` como base. Apenas variáveis com prefixo `VITE_` vão para o
bundle — nunca coloque segredos nelas.

## Histórico

A versão anterior em Next.js permanece na branch `feature/nextjs`.
