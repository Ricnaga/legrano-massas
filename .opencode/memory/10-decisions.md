# Decisões de arquitetura (ADRs)

## ADR-001 — Next 16 + React 19 com Webpack

- **Status:** implementado (PR C).
- **Decisão:** atualizar para Next 16.x + React/ReactDOM 19.x e manter
  **Webpack** (`next dev --webpack`, `next build --webpack`).
- **Motivo:** `@vanilla-extract/next-plugin` ainda tem suporte a Turbopack
  experimental; a doc oficial exige Next >= 16. O Webpack é o caminho estável.
- **Consequências:**
  - `next` fixado em `16.5.1` (o plugin importa módulos internos).
  - `dynamic({ ssr: false })` movido para `ClientProviders.tsx`.
  - `images.qualities` declarado.
  - `next lint` deixa de existir → `eslint .`.

## ADR-002 — TypeScript 5.9.3

- **Status:** implementado (PR C).
- **Decisão:** usar TS **5.9.3**, não 7.x.
- **Motivo:** `eslint-config-next`/`typescript-eslint` exigem peer
  `>=4.8.4 <6.1.0`.
- **Consequências:** `target` `ES2022`, sem `baseUrl`, `jsx: react-jsx`.

## ADR-003 — Manter ESLint + Prettier

- **Status:** implementado (PR C).
- **Decisão:** manter **ESLint 10 + `eslint-config-next` 16 + Prettier**, com
  flat config (`eslint.config.mjs`).
- **Alternativas:** Biome 2.6 (menos regras Next/type-aware) e oxlint 1.97 +
  oxfmt 0.82 (formatter 0.x). Ver `06-lint-format.md`.
- **Consequências:** `eslint .`; `.eslintrc.json` removido; CI com
  `prettier --check`.

## ADR-004 — lefthook no lugar de husky + lint-staged

- **Status:** implementado (PR B).
- **Decisão:** usar **lefthook** com `pre-commit`, `commit-msg` e `pre-push`.
- **Motivo:** um binário, sem dependência de Node no hook, staged files,
  `stage_fixed` e hooks num único `lefthook.yml`. Remove 2 dependências.
- **Consequências:** remover `.husky/`, `.lintstagedrc.js`, `husky`,
  `lint-staged` e o script `precommit`; `prepare` vira `lefthook install`.

## ADR-005 — `.opencode` enxuto (3 agents)

- **Status:** aprovado.
- **Decisão:** manter só `frontend-engineer`, `staff-engineer` e
  `devops-engineer`; remover agents/skills de stacks que o projeto não usa
  (Vue/Svelte/Nuxt/RN, backend, IA, DDD, Kafka, etc.).
- **Motivo:** `.opencode` deve refletir o projeto real.
- **Consequências:** `guardrails/` foi removida (não é diretório carregado);
  regras úteis foram fundidas no `system` dos agents e no `AGENTS.md`.

## ADR-006 — `memory/` + `AGENTS.md`

- **Status:** implementado.
- **Decisão:** `.opencode/memory/` (uma tecnologia por arquivo) carregada via
  `instructions` (`00-index.md`) e `references` (`memory`), mais um `AGENTS.md`
  na raiz.
- **Motivo:** contexto persistente e enxuto sem inflar o prompt.

## Plano de execução do upgrade

| PR  | Escopo                                                        | Status    |
| --- | ------------------------------------------------------------- | --------- |
| A   | Enxugar `.opencode`, `AGENTS.md`, `memory/`, `opencode.jsonc` | concluído |
| B   | lefthook substituindo husky + lint-staged                     | concluído |
| C   | Next 16 + React 19 + TS 5.9 + ESLint 10 flat                  | concluído |
| D   | Jest 30 + `next/jest`                                         | pendente  |

## Ordem de verificação

- Após cada PR: `pnpm typecheck`, `pnpm lint`, `pnpm test`.
- No PR C: validar `pnpm build` com `--webpack` e o app em `pnpm dev`.
- No PR D: rodar a suíte e atualizar snapshots com revisão.
