# Convenções

## Nomenclatura e arquivos

- Componentes: `PascalCase` (`Topbar.tsx`, `MenuDoughs.tsx`).
- Hooks: `useX.ts` (`useTopbar.ts`, `useMenuContext.ts`).
- Utils/funções: `camelCase` (`formatCurrency.ts`).
- Testes ao lado do alvo: `Topbar.test.tsx`, `hooks/useTopbar.test.ts`.
- CSS: apenas `src/index.css` (Tailwind). Sem arquivos `.styled.ts`, `.module.css` ou `styled-components`.

## Imports

Aliases (configurados em `tsconfig` **e** `vite.config.ts`):

| Alias            | Caminho             |
| ---------------- | ------------------- |
| `@shared/*`      | `src/shared/*`      |
| `@application/*` | `src/application/*` |
| `@assets/*`      | `src/assets/*`      |

- Preferir alias a `../../../`.
- Ordem de imports organizada pelo Biome (`organizeImports`).
- Importar Base UI por subpath: `@base-ui/react/drawer`.

## TypeScript

- `strict: true`; sem `any` sem justificativa.
- Preferir discriminated unions para ações de reducer e estados.
- Tipar `import.meta.env` em `src/vite-env.d.ts`.
- `tsc --noEmit` é a fonte de verdade dos tipos (Vite/esbuild não checa tipos).

## Estado

- `useReducer` + Context no `src/application/menu/`.
- Reducer **puro**: sem `localStorage`, `fetch` ou efeitos.
- Persistência no provider (`useEffect`) e leitura inicial via `getCartItems()`.
- Remover apenas a chave `VITE_STORAGE_KEY`; nunca `localStorage.clear()`.

## Estilo / formatação (Biome)

- Indentação 2 espaços, aspas simples, ponto e vírgula, trailing comma, largura 100.
- `biome check` no pre-commit (via lefthook) e no CI.
- Não rodar `--write` no CI.
- Sem ESLint/Prettier.

## Testes (Vitest + RTL)

- `describe`/`it` em pt-BR ou inglês, consistente por arquivo.
- Testar comportamento, não implementação (query por role/label/texto).
- `userEvent` em vez de `fireEvent` quando possível.
- Preferir `getByRole`; `data-testid` só quando não há alternativa acessível.
- Snapshots: revisar o diff antes de atualizar (`vitest -u`).
- Coverage com provider `v8`; não perseguir 100%, cobrir fluxos do carrinho e da topbar.

## Git

- Conventional Commits em pt-BR: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`.
- Escopo quando útil: `feat(cart):`, `fix(topbar):`.
- Subject ≤ 72 caracteres; corpo com linhas ≤ 100.
- Commits atômicos por contexto.
- Nunca commitar `.env`, `*.key`, `*.pem`, credenciais.

## Verificação antes de concluir

```bash
pnpm typecheck && pnpm lint && pnpm test:run
```
