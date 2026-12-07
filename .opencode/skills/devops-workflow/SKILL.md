---
name: devops-workflow
description: Use when working with CI/CD, GitHub Actions, Netlify, deployment, pnpm, Node version, environment variables, secrets, caching or build automation for a static Vite SPA. Trigger on keywords like "ci", "cd", "github actions", "netlify", "deploy", "preview", "env", "environment", "VITE_", "pnpm", "node", "cache", "secrets", "workflow", "build", "publish", "rollback".
metadata:
  audience: devops-engineer, staff-engineer
  scope: devops
  mode: implementation-review
---

# DevOps Workflow — Vite SPA na Netlify

Referência para CI/CD de um SPA estático (Vite + React + pnpm) hospedado na Netlify. **Sem Docker, sem Kubernetes, sem banco.**

## 1. Gerenciador e runtime

- **pnpm** declarado em `packageManager` no `package.json`; CI usa `corepack enable` ou `pnpm/action-setup`.
- **Node 24** no CI e na Netlify (`.nvmrc`/`engines` + `NODE_VERSION`).
- Commitar `pnpm-lock.yaml`; instalar com `--frozen-lockfile` no CI.

```json
{
  "packageManager": "pnpm@11.28.2",
  "engines": { "node": ">=24" }
}
```

## 2. Scripts esperados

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

## 3. GitHub Actions (qualidade)

O CI **verifica**; nunca corrige arquivos (`--write`/`--fix` ficam para o local).

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm biome ci .
      - run: pnpm typecheck
      - run: pnpm test:run --coverage
      - run: pnpm build
```

- `pnpm/action-setup` lê a versão do `packageManager`.
- `cache: pnpm` usa o store do pnpm; não cachear `node_modules`.
- Não instalar dependências com `npm`/`yarn`.

## 4. Netlify

```toml
[build]
  command = "pnpm build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "24"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

- Deploy de produção/preview pela integração Git da Netlify.
- Preview deploy automático por PR (configuração no painel).
- Se um dia usar deploy via CLI, aí sim entram token/secrets e um workflow dedicado.

## 5. Variáveis de ambiente

- Só variáveis públicas com prefixo `VITE_` vão para o bundle (`import.meta.env.VITE_*`).
- **Nunca** colocar segredo em `VITE_*` — é público por definição.
- `.env.example` documenta as chaves (ex.: `VITE_STORAGE_KEY=legrano-cart`).
- `.env`, `.env.local` no `.gitignore`.
- Valores por ambiente (produção/preview) configurados no painel da Netlify.

## 6. Segredos

- GitHub Secrets para credenciais (ex.: token de deploy, se houver).
- Netlify env vars para configuração de build.
- Rotação periódica; princípio do menor privilégio.
- Nunca imprimir secrets em log de workflow.

## 7. Cache e performance do pipeline

- Cachear o store do pnpm (feito por `setup-node` com `cache: pnpm`).
- Rodar jobs independentes em paralelo quando possível (lint/typecheck/test/build).
- `concurrency` cancela execuções antigas do mesmo ref.
- Build do Vite é rápido; o gargalo tende a ser instalação — o cache resolve.

## 8. Rollback e diagnóstico

- Netlify mantém deploys anteriores: rollback pelo painel (Deploys → publish de versão anterior).
- Falha de build: reproduzir localmente com `pnpm install --frozen-lockfile && pnpm build`.
- Falha de redirect em rota (`/menu` 404): confirmar a regra SPA `/* → /index.html`.

## 9. Checklist de PR de infra

- [ ] Não altera `src/**`.
- [ ] CI sem `--write`/`--fix`.
- [ ] `--frozen-lockfile` presente.
- [ ] Node/pnpm consistentes entre CI, Netlify e `packageManager`.
- [ ] Nenhum secret em código ou log.
- [ ] `netlify.toml` com `publish = "dist"` e redirect SPA.

## 10. Referências cruzadas

- **`security-review`** — exposição de env e secrets.
- **`design-principles`** — quando extrair reusable workflow/composite action.
