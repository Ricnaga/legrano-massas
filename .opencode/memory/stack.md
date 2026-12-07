# Stack — estado alvo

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
  "build": "tsc -b && vite build",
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

## TypeScript

- TS 7 é o compilador nativo (Go). `tsc`/`tsc -b` e typecheck funcionam; a **API JS do compilador** ainda não está pronta.
- Não usar ferramentas que dependem da API JS do TS (typescript-eslint type-aware, `ts-jest`). O stack usa Biome + esbuild.
- `tsconfig` com `isolatedModules`, `moduleResolution: "bundler"`, `types: ["vite/client"]`, `noEmit`.
- Aliases: `@shared/*`, `@application/*`, `@assets/*`.

## Variáveis de ambiente

- Somente variáveis públicas com prefixo `VITE_` (expostas ao bundle).
- `VITE_STORAGE_KEY` — chave do carrinho no `localStorage`.
- Documentar em `.env.example`. Nunca colocar segredo em variável `VITE_`.

## OpenCode

- `.opencode/opencode.json` carrega `memory/*.md` e `guardrails/universal.md` via `instructions`.
- `formatter` está **desligado** (evita o Prettier embutido brigar com o Biome).
- Na Fase 2, trocar para o Biome:
  ```json
  "formatter": {
    "biome": {
      "command": ["pnpm", "exec", "biome", "format", "--write", "$FILE"],
      "extensions": [".ts", ".tsx", ".js", ".jsx", ".json", ".css"]
    }
  }
  ```
