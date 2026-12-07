# Lint e formatação

## Estado atual

- **ESLint 8.57.0** + `eslint-config-next` 13.5.4 + `eslint-config-prettier`
  9.1.0.
- Config legada `.eslintrc.json`:

```json
{
  "extends": ["next/core-web-vitals", "prettier"]
}
```

- Script atual: `"lint": "next lint"`, `"lint:fix": "pnpm lint --fix"`.
- **Prettier 3.3.3** com `.prettierrc.json`:

```json
{
  "trailingComma": "all",
  "singleQuote": true,
  "bracketSameLine": false,
  "endOfLine": "auto"
}
```

## Upgrade para Next 16 / ESLint 10

`next lint` foi **removido** no Next 16. Migrar para flat config:

```js
// eslint.config.mjs
import { FlatCompat } from '@eslint/eslintrc';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
  ...nextVitals,
  prettier,
  { ignores: ['.next/**', 'coverage/**', '.coverage/**', 'dist/**'] },
];
```

- Apagar `.eslintrc.json`.
- Scripts: `"lint": "eslint ."`, `"lint:fix": "eslint . --fix"`.
- Prettier 3.10.2 + `endOfLine: "lf"`.
- `.prettierignore`: `pnpm-lock.yaml`, `.next`, `coverage`, `.coverage`, `dist`,
  `*.png`.
- CI: `pnpm lint` + `prettier --check .` (nunca `--fix`/`--write`).

## Decisão: manter ESLint + Prettier

Alternativas avaliadas (Dez/2026):

| Critério                | ESLint + Prettier               | Biome 2.6                | oxlint 1.97 + oxfmt 0.82 |
| ----------------------- | ------------------------------- | ------------------------ | ------------------------ |
| Regras Next             | oficiais (`eslint-config-next`) | subconjunto (~13 regras) | plugin `nextjs`, parcial |
| Type-aware              | `typescript-eslint` completo    | regras próprias, menos   | `tsgolint`, maioria      |
| Formatter               | Prettier maduro                 | nativo                   | `oxfmt` 0.x (pré-1.0)    |
| Config                  | 2 ferramentas                   | 1 binário                | 2 ferramentas            |
| Adequação (63 arquivos) | suficiente                      | boa                      | ganho irrelevante        |

**Decisão:** manter **ESLint 10 + `eslint-config-next` 16 + Prettier**. É o
caminho oficial do Next, cobre todas as regras `@next/next` e faz type-aware.

- Biome: única substituição viável de ferramenta única, mas perde cobertura de
  regras Next. Só via spike separado.
- oxlint: bom como camada incremental de performance; não substitui o formatter
  (oxfmt 0.x) nem compensa o tamanho do projeto.

## Referências

- `code-review-checklist` (skill) — checklist de review.
- `08-ci-cd.md` — lint no CI.
