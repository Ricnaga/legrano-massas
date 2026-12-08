# Testing — Jest + React Testing Library

- **Jest:** 30.5.2
- **React Testing Library:** `@testing-library/react` 16.3.3
- **jest-dom:** 6.4.8 · **user-event:** 14.6.14
- **ts-jest:** 29.4.15 · **jest-environment-jsdom:** 30.5.2
- **@vanilla-extract/jest-transform:** 1.1.22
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
  do `tsconfig.json` (lido com `readFileSync`, sem `import` de JSON — Jest 30
  exige import attribute).
- `roots: ['<rootDir>/app']`.
- Coverage: `collectCoverage: true`, diretório `.coverage`, provider `v8`,
  reporters `lcov`, `json`, `text`, `text-summary`.
- **Sem `preset: 'ts-jest'`:** o `next/jest` já define o SWC. O `ts-jest` é
  usado só para `pathsToModuleNameMapper`.
- O config pós-processa o resultado do `next/jest`:
  - remove o `moduleNameMapper` de CSS do Next (mapeava `*.css` para style mock
    e deixava `styles` como `undefined`);
  - coloca o transform `\.css\.ts$` **antes** do SWC.
- Snapshots do Jest 30 usam o header
  `https://jestjs.io/docs/snapshot-testing`.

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

## Migração para Jest 30 (concluída)

1. `jest@30`, `jest-environment-jsdom@30`, `@types/jest@30`.
2. Removido `preset: 'ts-jest'`; mantido `next/jest`.
3. `ts-jest@29.4.15` (suporta Jest 30).
4. `ts-jest` e `@testing-library/user-event` movidos para `devDependencies`.
5. `tsconfig.json` lido via `readFileSync` (Jest 30 rejeita JSON import sem
   import attribute).
6. Snapshot atualizado apenas no header (link da doc).

## Referências

- `frontend-testing-strategy` (skill).
- `04-vanilla-extract.md` — transform de `*.css.ts`.
