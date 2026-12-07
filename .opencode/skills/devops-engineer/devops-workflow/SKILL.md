---
name: devops-workflow
description: Use when working with CI/CD, GitHub Actions, Vercel, pnpm, environment variables, secrets, deploy or build of Legrano. Trigger on keywords like "ci", "cd", "github actions", "deploy", "vercel", "env", "environment", "secrets", "pnpm", "node", "workflow", "pipeline", "build", "frozen-lockfile".
---

# DevOps Workflow — Legrano

Automação e deploy de um app Next.js na **Vercel**, com CI no **GitHub
Actions**. Não há Docker, Kubernetes nem banco de dados.

## Pipeline (`.github/workflows/vercel.yaml`)

```text
Linting
  checkout
  pnpm/action-setup
  setup-node (cache: pnpm)
  pnpm install --frozen-lockfile
  pnpm typecheck
  pnpm lint
  pnpm exec prettier --check .
  pnpm test --ci

Deploy-Production (needs: Linting)
  vercel pull --yes --environment=production
  vercel build --prod
  vercel deploy --prebuilt --prod
```

Regras:

- CI **verifica**, não corrige: nunca `lint:fix`/`prettier --write` no workflow.
- `--frozen-lockfile` garante reprodutibilidade.
- Deploy só acontece se o job de qualidade passar.
- Node compatível com a toolchain (ESLint 10 e commitlint 21 exigem
  **Node >= 22.12**; não use Node 20 após o upgrade).
- Secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` via GitHub
  Secrets. Nunca em logs ou no repositório.

## pnpm

- Único gerenciador permitido (`pnpm-lock.yaml`, lockfile v9).
- Desabilite scripts postinstall não confiáveis quando necessário
  (`pnpm.onlyBuiltDependencies`).
- `pnpm install` local; `pnpm install --frozen-lockfile` no CI.
- Não versione `node_modules`.

## Variáveis de ambiente

- `.env.example` documenta as chaves necessárias.
- `.env` local pode existir, mas não deve guardar segredo de produção.
- Prefixo `NEXT_PUBLIC_` = visível no bundle do cliente. **Nunca** coloque
  segredo em variável pública.
- Chave atual: `NEXT_PUBLIC_STORAGE_KEY` (usada para persistir estado de UI no
  `localStorage`).

## Vercel

- Build feito pela CLI no CI (`vercel build --prebuilt`), depois deploy do
  artefato.
- Variáveis de ambiente de produção ficam no painel da Vercel.
- Rollback: usar a aba Deployments da Vercel para promover uma versão anterior.

## Segurança

- Nunca commitar `.env`, `.key`, `.pem`, `*credentials*`, `*secret*`.
- Aplicar permissões mínimas no workflow (`permissions: contents: read`).
- Revisar dependências: `pnpm audit`.
- Não interpolar input externo em scripts do workflow.

## Anti-patterns

- ❌ Rodar `--fix`/`--write` no CI (gera diff e pipeline não determinístico).
- ❌ `pnpm install` sem `--frozen-lockfile` no CI.
- ❌ Node desatualizado em relação ao `engines`/toolchain.
- ❌ Introduzir Docker/K8s para um app estático serverless (YAGNI).
- ❌ Segredo hardcoded ou em variável `NEXT_PUBLIC_*`.
