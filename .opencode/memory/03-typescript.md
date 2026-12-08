# TypeScript

- **Versão atual:** 5.9.3.
- **Não usar TS 7.x** enquanto `eslint-config-next`/`typescript-eslint` exigirem
  peer `>=4.8.4 <6.1.0`.

## `tsconfig.json` atual (resumo)

```jsonc
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "noEmit": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"],
      "@/components": ["./app/shared/components/index.ts"],
      "@/icons": ["./app/shared/icons/index.ts"],
    },
  },
}
```

- `target: ES2022` (o Next compila para os browsers alvo; `es5` era legado).
- Sem `baseUrl`: `paths` usam caminhos relativos (`./...`).
- `jsx: react-jsx` foi definido pelo `next build` (runtime automático).
- `include` cobre `.next/types/**/*.ts` e `.next/dev/types/**/*.ts`.

## Comandos

```bash
pnpm typecheck   # tsc -p tsconfig.json --noEmit --pretty
```

- Typecheck é único para o projeto inteiro; não há tsconfig por pacote.
- O CI e o pre-push rodam `pnpm typecheck`.

## Convenções

- Sem `any` sem justificativa em comentário.
- Preferir `unknown` a `any` em entradas externas.
- Usar discriminated unions para estados e ações.
- Tipos exportados apenas quando consumidos externamente.
- Não usar `as` para silenciar erro de tipo; corrigir o tipo de origem.
- `type X = Y` em vez de `interface X extends Y {}` vazio (regra
  `@typescript-eslint/no-empty-object-type`).

## Referências

- `typescript-best-practices` (skill).
- `tsconfig.json`, `jest.config.ts` (usa `pathsToModuleNameMapper`).
