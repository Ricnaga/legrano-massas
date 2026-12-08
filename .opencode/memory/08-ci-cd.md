# CI/CD — GitHub Actions + Vercel

Arquivo: `.github/workflows/vercel.yaml`
Nome: **CI & Deploy**

## Estrutura atual

```text
quality (ubuntu-latest), em push para main e pull_request
  actions/checkout@v4
  pnpm/action-setup@v4 (version: 11)
  actions/setup-node@v4 (node-version: 24, cache: pnpm)
  pnpm install --frozen-lockfile
  pnpm typecheck
  pnpm lint
  pnpm exec prettier --check .
  pnpm test --ci
  pnpm build

deploy (needs: quality, só push em main)
  vercel pull --yes --environment=production
  vercel build --prod
  vercel deploy --prebuilt --prod
```

- `permissions: contents: read`.
- Sem `--fix`/`--write` no CI; lint e formatação são verificações.
- Node 24 atende ESLint 10 (`^20.19 || ^22.13 || >=24`) e `eslint-config-next` 16.

## Secrets

- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` via GitHub Secrets.
- Nunca imprimir tokens em logs.
- Variáveis de produção ficam no painel da Vercel.
- Só o escopo de DevOps altera `.github/`, Vercel ou variáveis de ambiente.

## Cuidados

- O build usa `next build --webpack` (plugin vanilla-extract).
- `pnpm install` no CI sempre com `--frozen-lockfile`.
- O `pnpm-workspace.yaml` precisa permitir os builds (`@swc/core`, `esbuild`,
  `lefthook`) para o install não falhar como `ERR_PNPM_IGNORED_BUILDS`.

## Referências

- `devops-workflow` (skill).
- `09-package-manager.md`.
