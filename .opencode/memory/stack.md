# Stack — estado atual

Versões de referência (npm, dez/2026). Atualizar este arquivo quando uma dependência principal mudar.

| Camada           | Tecnologia                                | Versão     |
| ---------------- | ----------------------------------------- | ---------- |
| Build            | Vite + `@vitejs/plugin-react`             | 8.x        |
| UI               | React + React DOM                         | 19.x       |
| Linguagem        | TypeScript (nativo)                       | 7.0.x      |
| Rotas            | React Router (library mode)               | 7.x        |
| Estilo           | Tailwind CSS + `@tailwindcss/vite`        | 4.x        |
| Comportamento UI | Base UI (`@base-ui/react`)                | 1.9.x      |
| Ícones           | `lucide-react`                            | 1.x        |
| Testes           | Vitest + `@testing-library/react` + jsdom | 5.x / 16.x |
| Lint/format      | Biome                                     | 2.x        |
| Hooks            | lefthook                                  | 2.x        |
| Pacotes          | pnpm                                      | 11.x       |
| Runtime          | Node                                      | 24.x       |
| Deploy           | Netlify (SPA, `dist/`)                    | —          |

## Gerenciador de pacotes

- **pnpm** (campo `packageManager` no `package.json`; `corepack enable` no CI).
- Nunca commitar `node_modules`; commitar `pnpm-lock.yaml`.

## Scripts esperados

```json
{
  "dev": "vite",
  "build": "tsc --noEmit && vite build",
  "preview": "vite preview",
  "test": "vitest",
  "test:run": "vitest run",
  "coverage": "vitest run --coverage",
  "lint": "biome check .",
  "lint:fix": "biome check --write .",
  "format": "biome format --write .",
  "typecheck": "tsc --noEmit"
}
```

## Configuração

- `vite.config.ts` — apenas build/app: plugins (`react`, `tailwindcss`) e aliases.
- `vitest.config.ts` — testes: estende o `vite.config.ts` via `mergeConfig` e define
  `environment`, `setupFiles` e `coverage`.
- Quando existe `vitest.config.ts`, o Vitest ignora o `vite.config.ts`; por isso o
  merge é obrigatório para herdar plugins e aliases.
- `tsconfig` inclui `vite.config.ts` e `vitest.config.ts` no typecheck.

## TypeScript

- TS 7 é o compilador nativo (Go). O projeto usa `tsc --noEmit`; a **API JS do compilador** ainda não está pronta.
- Não usar ferramentas que dependem da API JS do TS (typescript-eslint type-aware, `ts-jest`). O stack usa Biome + esbuild.
- `tsconfig` com `isolatedModules`, `moduleResolution: "bundler"`, `types: ["vite/client"]`, `noEmit`.
- Aliases: `@shared/*`, `@application/*`, `@assets/*`.

## Variáveis de ambiente

- Somente variáveis públicas com prefixo `VITE_` (expostas ao bundle).
- `VITE_STORAGE_KEY` — chave do carrinho no `localStorage`.
- Documentar em `.env.example`. Nunca colocar segredo em variável `VITE_`.

## OpenCode

- `.opencode/opencode.json` carrega `memory/*.md` e `guardrails/universal.md` via `instructions`.
- `formatter` está **desligado**; a formatação é feita pelo Biome via `pnpm lint:fix`
  e pelo hook de pre-commit do lefthook.
