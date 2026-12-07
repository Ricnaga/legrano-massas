---
name: qa-testing-strategy
description: Use when writing, configuring, or debugging E2E tests, end-to-end automation, or integration flows. Covers Playwright setup, page objects, fixtures, CI config, and E2E patterns. Trigger on keywords like "e2e", "playwright", "end to end", "integration test", "page object", "fixture", "ci", "automation", "cypress".
---

# E2E Testing Strategy

Referência completa para testes end-to-end com Playwright.

## Setup

### Playwright

```bash
pnpm add -D @playwright/test
pnpm exec playwright install
```

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  retries: 2,
  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm dev',
    port: 5173,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
```

## Page Object Pattern

```ts
// e2e/pages/login-page.ts
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.fill('[data-testid="email-input"]', email);
    await this.page.fill('[data-testid="password-input"]', password);
    await this.page.click('[data-testid="login-button"]');
  }

  async expectError(message: string) {
    await expect(this.page.locator('[role="alert"]')).toContainText(message);
  }

  async expectRedirectedTo(path: string) {
    await this.page.waitForURL(path);
  }
}
```

### Page Object composto

```ts
// e2e/pages/dashboard-page.ts
import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  async expectUserName(name: string) {
    await expect(this.page.locator('[data-testid="user-name"]')).toContainText(
      name,
    );
  }

  async navigateToOrders() {
    await this.page.click('[data-testid="nav-orders"]');
  }

  async expectOrderCount(count: number) {
    await expect(
      this.page.locator('[data-testid="order-count"]'),
    ).toContainText(String(count));
  }
}
```

## E2E Tests

### Teste básico

```ts
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login-page';

test.describe('Login flow', () => {
  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@test.com', 'password123');
    await loginPage.expectRedirectedTo('/dashboard');
  });

  test('shows error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong@test.com', 'wrong');
    await loginPage.expectError('Invalid email or password');
  });
});
```

### Teste de fluxo completo

```ts
// e2e/checkout.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login-page';
import { DashboardPage } from './pages/dashboard-page';

test.describe('Checkout flow', () => {
  test('completes purchase', async ({ page }) => {
    // Login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@test.com', 'password123');

    // Navegar para produtos
    const dashboard = new DashboardPage(page);
    await dashboard.navigateToProducts();

    // Adicionar ao carrinho
    await page.click('[data-testid="add-product-1"]');
    await page.click('[data-testid="add-product-2"]');

    // Finalizar compra
    await page.click('[data-testid="checkout-button"]');
    await page.fill('[data-testid="card-number"]', '4242424242424242');
    await page.click('[data-testid="pay-button"]');

    // Verificar sucesso
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
  });
});
```

## Fixtures

```ts
// e2e/fixtures.ts
import { test as base } from '@playwright/test';
import { LoginPage } from './pages/login-page';
import { DashboardPage } from './pages/dashboard-page';

type TestFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: DashboardPage;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@test.com', 'password123');
    await use(new DashboardPage(page));
  },
});

export { expect } from '@playwright/test';
```

### Uso com fixtures

```ts
// e2e/dashboard.spec.ts
import { test, expect } from './fixtures';

test('shows user name', async ({ authenticatedPage }) => {
  await authenticatedPage.expectUserName('João');
});

test('navigates to orders', async ({ authenticatedPage }) => {
  await authenticatedPage.navigateToOrders();
  await expect(authenticatedPage.page).toHaveURL('/orders');
});
```

## CI Config

### GitHub Actions

```yaml
# .github/workflows/e2e.yml
name: E2E Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Install Playwright browsers
        run: pnpm exec playwright install --with-deps

      - name: Run E2E tests
        run: pnpm exec playwright test

      - name: Upload test report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

## Selectors

### Recomendados

```ts
// Preferir: roles e labels
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Email').fill('test@email.com');
await page.getByPlaceholder('Search...').fill('query');

// Alternativa: data-testid (quando necessário)
await page.click('[data-testid="submit-button"]');

// Evitar: seletores CSS frágeis
// ❌ await page.click(".btn-primary")
// ❌ await page.click("button:nth-child(2)")
```

## Comandos Úteis

```bash
# Rodar todos os testes
pnpm exec playwright test

# Rodar arquivo específico
pnpm exec playwright test e2e/login.spec.ts

# Rodar com UI
pnpm exec playwright test --ui

# Rodar em modo debug
pnpm exec playwright test --debug

# Verificar relatório
pnpm exec playwright show-report

# Rodar em Chromium apenas
pnpm exec playwright test --project=chromium
```

## Tips

- Testar fluxos críticos, não cada botão
- Usar Page Objects para reutilização
- Usar fixtures para setup/teardown
- Preferir `getByRole` e `getByLabel` (mais estável)
- Rodar E2E em CI para detecção regressiva
- Usar `test.describe` para agrupar testes relacionados
- Manter testes independentes (não depender de ordem)
- Usar `expect` com timeouts para async operations
- Screenshots automáticos em falhas
- Usar `data-testid` como último recurso
