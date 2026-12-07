# TypeScript

- **Versão atual:** 5.5.4.
- **Alvo aprovado:** **5.9.3**.
- **Não usar TS 7.x** enquanto `eslint-config-next`/`typescript-eslint` exigirem
  peer `>=4.8.4 <6.1.0`.

## `tsconfig.json` atual (resumo)

```jsonc
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "noEmit": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "baseUrl": ".",
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"],
      "@/components": ["app/shared/components/index.ts"],
      "@/icons": ["app/shared/icons/index.ts"],
    },
  },
}
```

## Ajustes do upgrade

- `target`: `es5` → `ES2022` (o Next compila para os browsers alvo; `es5` é
  legado e prejudica o downgrade de sintaxe).
- Remover `baseUrl` (não é mais necessário com `paths` relativos; o TS 5.x
  resolve `paths` a partir do arquivo).
- Manter `strict: true`, `noEmit: true`, `moduleResolution: "bundler"`.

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

## Referências

- `typescript-best-practices` (skill).
- `tsconfig.json`, `jest.config.ts` (usa `pathsToModuleNameMapper`).
