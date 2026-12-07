# CI/CD — GitHub Actions + Vercel

Arquivo: `.github/workflows/vercel.yaml`
Nome: **Vercel Production Deployment**

## Estrutura atual

```text
Linting (ubuntu-latest)
  actions/checkout@v4
  pnpm/action-setup@v4 (version: 9)
  actions/setup-node@v4 (node-version: 20, cache: pnpm)
  pnpm install
  pnpm typecheck
  pnpm lint:fix          # ❌ corrigir no CI
  pnpm prettier --write . # ❌ corrigir no CI

Deploy-Production (needs: Linting)
  vercel pull --yes --environment=production
  vercel build --prod
  vercel deploy --prebuilt --prod
```

- Trigger atual: `push` na branch `feature/nextjs` (ajustar para `main` após o
  merge).

## Problemas a corrigir

1. **Node 20** não atende ESLint 10/commitlint 21 (exigem Node >= 22.12). Usar
   Node 22 LTS ou 24.
2. `pnpm install` sem `--frozen-lockfile` → build não reprodutível.
3. `lint:fix` e `prettier --write` alteram arquivos no CI. Trocar por
   `pnpm lint` e `prettier --check .`.
4. Falta rodar `pnpm test --ci`.
5. Falta `permissions: contents: read`.

## Pipeline alvo

```yaml
name: CI & Deploy
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 11
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
      - run: pnpm lint
      - run: pnpm exec prettier --check .
      - run: pnpm test --ci

  deploy:
    needs: quality
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    env:
      VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
      VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 11
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm add --global vercel@latest
      - run: vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}
      - run: vercel build --prod --token=${{ secrets.VERCEL_TOKEN }}
      - run: vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Secrets

- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` via GitHub Secrets.
- Nunca imprimir tokens em logs.
- Variáveis de produção ficam no painel da Vercel.

## Referências

- `devops-workflow` (skill).
- `09-package-manager.md`.
