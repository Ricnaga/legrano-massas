# Git hooks — lefthook

O projeto migrou de **husky + lint-staged** para **lefthook 2.3.2**.

## `lefthook.yml`

```yaml
pre-commit:
  jobs:
    - run: pnpm exec eslint --fix {staged_files}
      glob: '*.{js,jsx,ts,tsx}'
      stage_fixed: true
    - run: pnpm exec prettier --write {staged_files}
      glob: '*.{js,jsx,ts,tsx,json,css,md}'
      stage_fixed: true

commit-msg:
  jobs:
    - run: pnpm exec commitlint --edit {1}

pre-push:
  jobs:
    - run: pnpm typecheck
    - run: pnpm test --ci
```

- `stage_fixed: true` re-adiciona os arquivos corrigidos ao commit.
- Não usar `parallel: true` em jobs com `stage_fixed` (risco de corrida no
  `git add`).
- Instalação: `pnpm add -D lefthook` e `"prepare": "lefthook install"`.
- Se o husky tiver deixado `core.hooksPath=.husky/_`, rodar
  `git config --unset core.hooksPath` antes de `lefthook install`.

## commitlint (`commitlint.config.js`)

- Base `@commitlint/config-conventional`.
- `header-max-length`: 150.
- `subject-case`: `sentence-case`, `pascal-case`, `upper-case`.
- Tipos permitidos: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`,
  `refactor`, `improvement`, `enhancement`, `revert`, `style`, `test`,
  `release`, `deps`.

## Commitizen

- `.czrc` + `cz-conventional-changelog`.
- Script: `"commit": "git-cz"`.
- Com lefthook, pode ser usado via hook `prepare-commit-msg`
  (`pnpm exec cz --hook`).

## Migração (concluída)

- Dependências `husky` e `lint-staged` removidas.
- Pasta `.husky/` e `.lintstagedrc.js` removidas.
- Script `precommit` removido.
- `prepare` passou de `husky install` para `lefthook install`.
- `pnpm-workspace.yaml` libera os builds de `lefthook` e `esbuild`.

## Referências

- `devops-workflow` (skill) — pipeline.
- `commands/commit.md`.
