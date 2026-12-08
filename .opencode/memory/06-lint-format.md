# Lint e formatação

## Estado atual

- **ESLint 10.16.0** + `eslint-config-next` 16.5.1 + `eslint-config-prettier`
  10.1.9.
- **Prettier 3.10.2** com `.prettierrc.json`:

```json
{
  "trailingComma": "all",
  "singleQuote": true,
  "bracketSameLine": false,
  "endOfLine": "auto"
}
```

- Scripts: `"lint": "eslint ."`, `"lint:fix": "eslint . --fix"`.
  (`next lint` não existe mais no Next 16.)

## Flat config (`eslint.config.mjs`)

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ['next.config.js', 'app/application/test/transform/index.js'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    '.coverage/**',
    'next-env.d.ts',
  ]),
]);
```

- `.eslintrc.json` foi removido.
- O pacote `eslint-config-next` exporta `core-web-vitals` e `typescript` (flat);
  `eslint-config-prettier/flat` desliga regras de estilo.
- Arquivos CommonJS (`next.config.js`, transform de teste) liberam
  `no-require-imports`.

## `.prettierignore`

`pnpm-lock.yaml`, `.next`, `coverage`, `.coverage`, `dist`, `*.png`.

## CI

- `pnpm lint` + `pnpm exec prettier --check .` — nunca `--fix`/`--write` no CI.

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
