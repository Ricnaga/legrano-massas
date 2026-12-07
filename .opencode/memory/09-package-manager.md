# Package manager e ambiente

## pnpm

- **Gerenciador único:** pnpm (lockfile `pnpm-lock.yaml`, `lockfileVersion: 9.0`).
- **Versão local:** 11.28.2.
- **Node local:** v24.19.0.
- **Node no CI (atual):** 20 ❌ → usar 22 LTS ou 24 após o upgrade.
- `npm`/`yarn` são bloqueados via `engines` (mensagem pedindo pnpm).

## `package.json` (pontos de atenção)

- `engines` só tem mensagens para `yarn`/`npm`; não declara `node`/`pnpm`.
  Sugestão no upgrade:

```json
"packageManager": "pnpm@11.28.2",
"engines": {
  "node": ">=22.12.0",
  "pnpm": ">=11"
}
```

- `test:snap` já usa `pnpm test -u`.
- `@testing-library/user-event` e `ts-jest` ainda estão em `dependencies` → mover
  para `devDependencies` no upgrade.
- `prepare` já usa `lefthook install`; `precommit` (lint-staged) foi removido.

## `pnpm-workspace.yaml`

Desde o pnpm 11, configurações do pnpm saíram do `package.json` e do `.npmrc`:

```yaml
allowBuilds:
  esbuild: true
  lefthook: true

minimumReleaseAgeExclude:
  - lefthook@2.3.2
  # ...demais binários por plataforma
```

- `allowBuilds` libera os `postinstall` de `esbuild` e `lefthook`.
- `minimumReleaseAgeExclude` libera a versão exata do lefthook mais recente.

## Ambiente

- `.env` está versionado e contém apenas:

```text
NEXT_PUBLIC_STORAGE_KEY="@LEGRANO"
```

- `.env.example` documenta a chave.
- `NEXT_PUBLIC_*` é público no bundle do cliente; nunca colocar segredo.
- A chave é usada pelo estado de UI persistido em `localStorage`.

## Instalação

```bash
pnpm install
pnpm install --frozen-lockfile   # CI
```

## Referências

- `08-ci-cd.md`.
- `07-git-hooks.md`.
