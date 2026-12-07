# vanilla-extract

- **Versões atuais:** `@vanilla-extract/css` 1.15.3, `recipes` 0.5.3,
  `next-plugin` 2.4.3, `jest-transform` 1.1.6.
- **Alvo no upgrade Next 16:** `next-plugin` 2.5.2 (exige Next >= 16).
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
      ghost: { background: 'transparent' },
    },
  },
});
```

```tsx
import { button } from './button.css';
<button className={button({ variant: 'primary' })} />;
```

## Build

- Integração via `createVanillaExtractPlugin()` em `next.config.js`.
- Com Next 16, rodar `next dev --webpack` e `next build --webpack`.
- O plugin importa módulos internos do Next → fixar `next` em versão exata.

## Testes

- `jest.config.ts` transforma `*.css.ts` com
  `@vanilla-extract/jest-transform`.
- Sem esse transform, imports de estilo quebram no Jest.

## Regras

- Tokens do tema em vez de valores mágicos (cor, espaçamento, raio, fonte).
- Uma classe/recipe por arquivo de componente; sem CSS global novo fora do tema.
- Não importar `*.css.ts` em Server Component que não renderiza a classe.
