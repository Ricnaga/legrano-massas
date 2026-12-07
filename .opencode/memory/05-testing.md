# Testing — Jest + React Testing Library

- **Jest:** 29.7.0
- **React Testing Library:** `@testing-library/react` 16.0.0
- **jest-dom:** 6.4.8 · **user-event:** 14.5.2
- **ts-jest:** 29.2.4 · **jest-environment-jsdom:** 29.7.0
- Sem Vitest, Playwright ou Cypress.

## Configuração (`jest.config.ts`)

- Base: `next/jest` (`nextJest({ dir: './' })`).
- Ambiente: `jsdom`.
- `setupFilesAfterEnv`: `app/application/test/jest.setup.ts`
  (`import '@testing-library/jest-dom';`).
- `transform`:
  - `\\.(jpg|jpeg|png)$` → `app/application/test/transform/index.js`
  - `\\.css\\.ts$` → `@vanilla-extract/jest-transform`
- `moduleNameMapper`: `pathsToModuleNameMapper` do `ts-jest` usando os `paths`
  do `tsconfig.json`.
- `roots: ['<rootDir>/app']`.
- Coverage: `collectCoverage: true`, diretório `.coverage`, provider `v8`,
  reporters `lcov`, `json`, `text`, `text-summary`.
- **Problema conhecido:** há `preset: 'ts-jest'` junto com `next/jest`
  (preset duplicado). No upgrade para Jest 30, remover o preset e manter só
  `next/jest`; `ts-jest@29.4+` suporta Jest 30.

## Comandos

```bash
pnpm test
pnpm test --watch
pnpm test --coverage
pnpm test <path>
pnpm test -u       # snapshots (revisar diff antes)
```

## Testes existentes

- `app/(screen)/(home)/home.test.tsx` — snapshot da home.
- Helper: `app/application/test/testing-library/index.tsx`
  (`renderWithTheme`, `userEvent`).

## Estratégia

- Testar comportamento (role/label/texto), não implementação.
- `userEvent.setup()` em vez de `fireEvent`.
- Mockar browser APIs (`localStorage`, `matchMedia`) no teste.
- Evitar snapshot de componente inteiro; preferir asserções explícitas.
- Ao mudar UI intencionalmente: `-u` + revisão do diff do snapshot.

## Migração para Jest 30 (PR D)

1. `jest@30`, `jest-environment-jsdom@30`, `@types/jest` correspondente.
2. Remover `preset: 'ts-jest'`; manter `next/jest`.
3. `ts-jest@29.4+` (suporta Jest 30 e TS `>=4.3 <7`).
4. Mover `ts-jest` e `@testing-library/user-event` de `dependencies` para
   `devDependencies`.
5. `test:snap` já usa `pnpm test -u`.

## Referências

- `frontend-testing-strategy` (skill).
- `04-vanilla-extract.md` — transform de `*.css.ts`.
