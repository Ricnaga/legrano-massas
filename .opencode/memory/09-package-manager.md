# Package manager e ambiente

## pnpm

- **Gerenciador único:** pnpm (lockfile `pnpm-lock.yaml`, `lockfileVersion: 9.0`).
- **Versão local:** 11.28.2 (`packageManager: pnpm@11.28.2`).
- **Node local:** v24.19.0.
- **Node no CI:** 24.
- `npm`/`yarn` são bloqueados via `engines` (mensagem pedindo pnpm).

## `package.json` (pontos de atenção)

```json
"packageManager": "pnpm@11.28.2",
"engines": {
  "node": ">=22.13.0",
  "pnpm": ">=11"
}
```

- `prepare` usa `lefthook install`; `precommit` (lint-staged) foi removido.
- `test:snap` usa `pnpm test -u`.
- `@vanilla-extract/css`/`recipes` estão em `dependencies` (usados em runtime).
- `ts-jest` e `@testing-library/user-event` foram movidos para
  `devDependencies` no PR D.

## `pnpm-workspace.yaml`

Desde o pnpm 11, configurações do pnpm saíram do `package.json` e do `.npmrc`:

```yaml
allowBuilds:
  '@parcel/watcher': true
  '@swc/core': true
  esbuild: true
  lefthook: true

minimumReleaseAgeExclude:
  - lefthook@2.3.2
  # ...demais binários por plataforma
```

- `allowBuilds` libera os `postinstall` de `@parcel/watcher`, `@swc/core`,
  `esbuild` e `lefthook` (o `next/jest` usa SWC).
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
