---
description: Gera scaffold de uma página/feature em React + Vite + Tailwind, seguindo a estrutura do projeto.
agent: frontend-engineer
---

Gere a estrutura de uma feature ou página no projeto.

## Argumentos

`$ARGUMENTS` deve conter o caminho/nome da feature (ex.: `menu/doughs`, `home/contacts`).

## Passos

1. Analisar a estrutura existente (`src/pages`, `src/shared`, `src/application`) e seguir o padrão do projeto.
2. Criar apenas o necessário — sem arquivos vazios "por simetria".

### Estrutura de página

```
src/pages/<Feature>/
├── <Feature>Page.tsx
├── components/
│   ├── <Component>/<Component>.tsx
│   └── <Component>/<Component>.test.tsx
└── hooks/                  # se houver lógica própria
    └── use<Feature>.ts
```

### Padrão do componente

```tsx
type ComponentProps = {
  title: string;
  onSelect: (id: string) => void;
};

export function Component({ title, onSelect }: ComponentProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <button
        type="button"
        onClick={() => onSelect(title)}
        className="rounded-card bg-primary px-4 py-2 text-ink-contrast focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Selecionar
      </button>
    </section>
  );
}
```

### Regras

- Tailwind + tokens de `@theme`; sem MUI/Emotion/CSS-in-JS.
- Comportamento de UI (drawer/dialog) com Base UI; ícones com `lucide-react`.
- Rotas internas com `Link` do React Router.
- Estado de carrinho via Context (`useMenuContext`), nunca local duplicado.
- Incluir teste de comportamento com Vitest + RTL.
- Registrar a rota em `src/application/routes/` quando for uma página.

## Notas

- Adaptar ao padrão real do repositório; não criar `components/ui/` (isso seria shadcn).
- Não instalar dependências novas sem justificar.
