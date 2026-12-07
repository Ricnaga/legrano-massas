---
name: frontend-testing-strategy
description: Use when writing, configuring, or debugging Jest tests for React components, Next.js pages, hooks, and vanilla-extract styles in Legrano. Covers React Testing Library, jest-dom, user-event, snapshots, mocks, coverage and test data. Trigger on keywords like "test", "jest", "testing library", "rtl", "mock", "coverage", "snapshot", "spec", "describe", "it", "render", "user-event".
---

# Testing Strategy — Legrano

O projeto usa **Jest + React Testing Library**, configurado por `next/jest`.
Não há Vitest, Playwright ou Cypress.

## Configuração atual

- `jest.config.ts` usa `nextJest({ dir: './' })`.
- Ambiente: `jsdom`.
- `setupFilesAfterEnv`: `app/application/test/jest.setup.ts`
  (`import '@testing-library/jest-dom';`).
- `transform`:
  - imagens (`jpg/jpeg/png`) → `app/application/test/transform/index.js`
  - `*.css.ts` → `@vanilla-extract/jest-transform`
- Aliases do `tsconfig` mapeados com `pathsToModuleNameMapper`
  (`@/*`, `@/components`, `@/icons`).
- Coverage em `.coverage` (provider `v8`, reporters `lcov`, `json`, `text`).
- Existe hoje um teste de snapshot: `app/(screen)/(home)/home.test.tsx`.

## Comandos

```bash
pnpm test                 # jest
pnpm test --watch
pnpm test --coverage
pnpm test <path>       # um arquivo
pnpm test -u           # atualizar snapshots (revisar antes!)
```

## Estrutura de um teste

Teste ao lado do código, com sufixo `.test.tsx`/`.test.ts`:

```text
app/(screen)/(home)/
├── page.tsx
├── page.css.ts
└── home.test.tsx
```

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Home } from './page';

describe('<Home />', () => {
  it('renderiza o título', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: /legrano/i }),
    ).toBeInTheDocument();
  });

  it('abre o menu ao clicar', async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole('button', { name: /menu/i }));
    expect(screen.getByRole('dialog')).toBeVisible();
  });
});
```

Use o helper do projeto quando precisar de tema/provider:
`app/application/test/testing-library/index.tsx` (`renderWithTheme`, `userEvent`).

## Boas práticas

- Teste **comportamento**, não implementação: prefira queries por role, label e
  texto a `data-testid`.
- Use `userEvent.setup()` em vez de `fireEvent`.
- Não faça snapshot de componente inteiro sem necessidade; snapshots grandes
  escondem regressões. Prefira asserções explícitas.
- Ao mudar UI intencionalmente, rode `pnpm test -u` e revise o diff do
  snapshot antes de commitar.
- Mocke apenas o que é externo ao componente (fetch, localStorage, timers).
- Limpe mocks entre testes (`clearMocks: true` já está configurado).
- Hooks com browser API (`localStorage`, `matchMedia`) precisam de mock no
  teste, não de `ssr: false` na aplicação.

## Ao migrar para Jest 30 (PR futuro)

- Manter `next/jest` como base e **remover** `preset: 'ts-jest'` duplicado.
- `ts-jest@29.4+` suporta Jest 30 e TypeScript `>=4.3 <7`.
- Garantir `jest-environment-jsdom` na mesma major do Jest.
- Revisar `@types/jest` e `@testing-library/*`.

## Anti-patterns

- ❌ Testar detalhes internos (estado, nome de função) em vez de UI.
- ❌ `await waitFor` em algo que já é síncrono.
- ❌ Snapshots commitados sem revisão.
- ❌ Testes que dependem de ordem de execução.
- ❌ Chamar `localStorage` real sem limpar entre testes.
