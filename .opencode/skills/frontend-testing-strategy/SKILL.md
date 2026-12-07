---
name: frontend-testing-strategy
description: Use when writing, configuring, or debugging unit and integration tests for React components, hooks, pages, or stores. Covers Vitest, React Testing Library, jest-dom, userEvent, mocking, coverage, snapshots and test data builders. Trigger on keywords like "test", "vitest", "testing library", "rtl", "jest-dom", "mock", "coverage", "snapshot", "spec", "describe", "it", "builder", "hook test", "component test".
metadata:
  audience: frontend-engineer, qa-engineer
  scope: frontend-testing
  mode: implementation-review
---

# Testing Strategy — Vitest + RTL

Referência para testes unitários e de integração de apps React com TypeScript, Vite e Vitest.

> Esta skill cobre **unidade/integração**. Para fluxos end-to-end, ver `qa-testing-strategy`.

## 1. Setup (Vite + Vitest)

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': '/src/shared',
      '@application': '/src/application',
      '@assets': '/src/assets',
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/application/test/setupTests.ts',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/application/test/**',
        'src/**/*.d.ts',
      ],
    },
  },
});
```

```ts
// src/application/test/setupTests.ts
import '@testing-library/jest-dom/vitest';
```

Dependências: `vitest`, `@vitest/coverage-v8`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`.

## 2. Estrutura de teste

- Teste ao lado do alvo: `Topbar.test.tsx`, `hooks/useTopbar.test.ts`.
- Helper de render com providers quando necessário (`src/application/test/testing-library/`).
- Builders para dados de teste, evitando fixtures gigantes repetidas.

```tsx
// testing-library/index.tsx
import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { MenuProvider } from '@application/menu';

export function renderWithProviders(ui: ReactElement) {
  return render(<MenuProvider>{ui}</MenuProvider>);
}
```

## 3. Queries e interação

- Preferir queries acessíveis: `getByRole`, `getByLabelText`, `getByText`.
- `data-testid` só quando não há seletor semântico.
- `userEvent` em vez de `fireEvent`:

```tsx
import userEvent from '@testing-library/user-event';

it('adiciona item ao carrinho', async () => {
  const user = userEvent.setup();
  renderWithProviders(<MenuDoughs />);
  await user.click(screen.getByRole('button', { name: /adicionar nhoque/i }));
  expect(screen.getByText(/1 item/i)).toBeInTheDocument();
});
```

- `await` sempre que a interação dispara atualização de estado.
- Não usar `sleep`; usar `findBy*`/`waitFor` para assíncrono.

## 4. Testes de hook

```ts
import { renderHook, act } from '@testing-library/react';

it('incrementa a quantidade', () => {
  const { result } = renderHook(() => useTopbar());
  act(() => result.current.addAmount('nhoque'));
  expect(result.current.totalItems).toBe(1);
});
```

## 5. Mocking

Mockar apenas o necessário — borda do sistema, não lógica interna.

```ts
// localStorage isolado por teste
beforeEach(() => localStorage.clear());

// window.open (checkout WhatsApp)
const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
```

- `vi.fn()`, `vi.spyOn()`, `vi.mock()` (hoisted).
- Restaurar mocks: `vi.restoreAllMocks()` em `afterEach`.
- Nunca mockar o componente que está sob teste.

## 6. Snapshots

- Usar com parcimônia, em estruturas estáveis (ex.: resumo de itens do carrinho).
- Revisar o diff antes de `-u`; snapshot atualizado sem revisão esconde regressão.
- Preferir asserções explícitas para comportamento.

## 7. Cobertura

- Provider `v8`, relatório `text` + `html`.
- Priorizar fluxos de negócio: adicionar/remover item, total, link do WhatsApp, persistência.
- Não perseguir 100%; cobrir caminhos com risco real (borda, erro, vazio).

## 8. Regras

1. Testar comportamento observável, não implementação.
2. Testes independentes e sem ordem.
3. Um motivo de falha por teste; nome descreve o cenário.
4. Sem `console.log` de debug no commit.
5. Rodar `pnpm test:run` antes de concluir.

## 9. Referências cruzadas

- **`qa-testing-strategy`** — E2E com Playwright.
- **`react-patterns`** — padrões de componente/hook testáveis.
- **`code-review-checklist`** — o que revisar em testes.
