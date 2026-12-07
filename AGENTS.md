# Legrano Massas — instruções do projeto

Site institucional/catálogo da **Legrano Culinária Artesanal**: duas páginas (Home e Menu), carrinho em `localStorage` e checkout via WhatsApp. SPA estática hospedada na Netlify.

> Antes de qualquer tarefa, leia os arquivos de `.opencode/memory/` (stack, arquitetura, UI, convenções, decisões e produto). Eles são a fonte de verdade do projeto.

## Stack

- **Vite 8** + `@vitejs/plugin-react`
- **React 19** + **TypeScript 7** (compilador nativo; typecheck com `tsc --noEmit`)
- **React Router 7** (library mode)
- **Tailwind CSS 4** + **Base UI 1.9** + `lucide-react` (sem MUI/Emotion)
- Estado: **`useReducer` + Context** + `localStorage`
- Testes: **Vitest 5** + **React Testing Library 16** + `@testing-library/jest-dom`
- Lint/format: **Biome 2**
- Git hooks: **lefthook 2**
- Pacotes: **pnpm** · Node **24**

## Comandos

```bash
pnpm install          # instala dependências
pnpm dev              # servidor de desenvolvimento (Vite)
pnpm build            # typecheck + build de produção (dist/)
pnpm preview          # preview do build
pnpm test             # Vitest em watch
pnpm test:run         # Vitest uma vez
pnpm coverage         # Vitest com coverage
pnpm lint             # Biome check (lint + format + imports)
pnpm lint:fix         # Biome check --write
pnpm format           # Biome format --write
pnpm typecheck        # tsc --noEmit
```

## Estrutura

```text
src/
├── application/        # providers, rotas, config, tema
│   ├── menu/           # MenuProvider, menuReducer, categorias, storage
│   ├── routes/         # RouterProvider (React Router)
│   └── test/           # setup e helpers de teste
├── pages/              # Home e Menu (páginas + componentes locais)
├── shared/             # componentes e utils reutilizáveis
├── assets/             # imagens
├── App.tsx
├── main.tsx
└── index.css           # Tailwind (@import + @theme)
```

## Convenções

- Componentes em `PascalCase` (`Topbar.tsx`); hooks em `useX.ts`; utils em `camelCase`.
- Imports absolutos: `@shared/*`, `@application/*`, `@assets/*`.
- Estilo **somente** com utilitários Tailwind e tokens de `@theme`; sem `styled()`, `sx` ou CSS-in-JS.
- Componentes de UI com comportamento (drawer, dialog, botão) usam **Base UI**; ícones usam `lucide-react`.
- Estado do carrinho: reducer **puro**; persistência em `localStorage` fora do reducer (provider/effect).
- Testes de componente ficam ao lado do componente (`*.test.tsx`); hooks em `hooks/*.test.ts`.
- TypeScript estrito: sem `any` sem justificativa; preferir tipos explícitos e discriminated unions.

## Regras de verificação

- Antes de concluir qualquer tarefa, rode `pnpm typecheck`, `pnpm lint` e `pnpm test:run`.
- Mudanças de UI: validar responsivo (mobile-first) e acessibilidade (foco, labels, contraste).
- Não commitar segredos, `.env` ou credenciais. Variáveis públicas usam prefixo `VITE_`.

## Roteamento de agentes

- **Implementação de app/UI/estado** → `frontend-engineer`
- **Decisões visuais, tokens, layout, a11y** → `designer-ux-ui`
- **Testes e qualidade de fluxo** → `qa-engineer`
- **CI/CD, Netlify, env, pnpm/Node** → `devops-engineer`
- **Revisão e arquitetura** → `staff-engineer`

## Guardrails

- Nunca entregar código sem os testes correspondentes.
- Não alterar arquivos fora do escopo do agente sem delegação explícita.
- Não silenciar erros (`catch` vazio, `console.log` como tratamento).
- Mudanças que afetam mais de 3 módulos ou 10 arquivos devem ser divididas.
