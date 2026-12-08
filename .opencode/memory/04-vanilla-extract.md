# vanilla-extract

- **Versões atuais:** `@vanilla-extract/css` 1.21.3, `recipes` 0.5.7,
  `next-plugin` 2.5.2, `jest-transform` 1.1.22.
- Única solução de estilos do projeto. **Não usar** Tailwind, CSS Modules,
  Styled Components ou `style` inline.

## Estrutura

```text
app/application/theme/
├── theme.css.ts        # tokens (cores, spacing, tipografia, breakpoints)
├── global.css.ts       # estilos globais
├── animations.css.ts   # keyframes
└── index.css.ts        # re-export

app/(screen)/(home)/
├── page.tsx
└── page.css.ts         # estilos da página, importados pelo page.tsx
```

- Estilo sempre em arquivo irmão `*.css.ts` (kebab para páginas, Pascal para
  componentes, seguindo o nome do arquivo).
- Componentes reutilizáveis usam `@vanilla-extract/recipes` para variantes
  (ex.: `Button`).

## Uso

```ts
// button.css.ts
import { recipe } from '@vanilla-extract/recipes';
import { style } from '@vanilla-extract/css';
import { vars } from '@/app/application/theme';

export const button = recipe({
  base: { borderRadius: vars.radius.md, padding: vars.spacing.sm },
  variants: {
    variant: {
      primary: { background: vars.color.primary },
```

## Next 16

- `@vanilla-extract/next-plugin` 2.5.2 exige **Next >= 16** e depende de
  **Webpack** → scripts usam `next dev --webpack` / `next build --webpack`.
- `next.config.js` mantém o wrapper `createVanillaExtractPlugin()`.
- O plugin importa módulos internos do Next; manter `next` em versão exata
  (`16.5.1`).

## Jest

- `@vanilla-extract/jest-transform` processa `*.css.ts`.
- `jest.config.ts` pós-processa o config do `next/jest`:
  - remove o `moduleNameMapper` de CSS do Next (mapeava `*.css` para style mock
    e deixava `styles` como `undefined`);
  - coloca o transform `\.css\.ts$` **antes** do SWC.

## Referências

- `frontend-patterns` (skill) — tema e componentes.
- `nextjs-patterns` (skill) — integração com Next.
