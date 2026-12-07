# UI — Tailwind 4 + Base UI

Sem MUI, sem Emotion, sem CSS-in-JS. Estilo **somente** com utilitários Tailwind e tokens de `@theme`.

## Setup

`src/index.css`:

```css
@import 'tailwindcss';

@theme {
  /* ...tokens abaixo... */
}
```

`vite.config.ts` inclui o plugin `@tailwindcss/vite`. Não existe `tailwind.config.ts`.

## Tokens (`@theme`)

Portados de `src/application/theme/mui/theme.ts` (referência original; o arquivo MUI será removido).

```css
@theme {
  --color-brand-default: #6c844c; /* fundo */
  --color-brand-paper: #e1e4bc; /* superfícies */
  --color-primary: #d0b474;
  --color-primary-dark: #edca61;
  --color-primary-light: #ecce9a;
  --color-secondary: #5a4b2a;
  --color-secondary-dark: #664a1e;
  --color-secondary-light: #ae8a50;
  --color-accent: #c74213; /* info / destaque */
  --color-danger: #c82b0d; /* erro */
  --color-ink: #fcecdc; /* texto principal */
  --color-ink-contrast: #5e3923; /* texto sobre botão primário */

  --font-display: 'Ibarra Real Nova', serif;

  --radius-card: 0.75rem;
}
```

- Fonte **Ibarra Real Nova** (display). Carregar via `<link>` no `index.html` ou `@font-face`.
- Espaçamento: usar a escala nativa do Tailwind (`4 = 1rem`); não recriar o `spacing(factor) => rem` do MUI.
- Tipografia: mapear os tamanhos do tema para classes (`text-4xl`…`text-base`) + `tracking-*` quando o design exigir.

## Base UI

Pacote: `@base-ui/react` (imports por subpath, ex.: `@base-ui/react/drawer`). Headless: entrega comportamento, foco, ARIA e gestos — **não** entrega estilo.

Componentes usados neste app:

| Necessidade                         | Base UI                                                                |
| ----------------------------------- | ---------------------------------------------------------------------- |
| Carrinho lateral (mobile e desktop) | `Drawer` (`Root`, `Portal`, `Backdrop`, `Popup`, `SwipeArea`)          |
| Ações/botões                        | `Button` (ou `<button>` com classes, se não precisar do comportamento) |
| Confirmações/modais futuros         | `Dialog`                                                               |

Regras:

- Estilizar via `className` nos slots e estados `data-*` (`data-open`, `data-starting-style`, `data-ending-style`, `data-side`).
- `Drawer` já resolve focus trap, scroll lock, ESC, backdrop, ARIA e swipe. Não reimplementar.
- Não criar pasta `components/ui/` gerada por CLI (isso é shadcn). Componentes vivem em `src/shared/components/` e `src/pages/**/components/`.

## Mapeamento MUI → Base UI + Tailwind

| MUI (atual)           | Substituto                                              |
| --------------------- | ------------------------------------------------------- |
| `AppBar` / `Toolbar`  | `<header class="sticky top-0 …">` + flex                |
| `Grid`                | `flex`/`grid` utilities                                 |
| `CardMedia` / `Card`  | `<img>` / `<article>` + classes                         |
| `Badge`               | `<span>` posicionado (`absolute -top-1 -right-1`)       |
| `IconButton`          | Base UI `Button` ou `<button>` + `focus-visible:ring-*` |
| `SwipeableDrawer`     | Base UI `Drawer`                                        |
| `Fade` / `Grow`       | transições CSS / keyframes com `data-*`                 |
| `Typography`          | tags semânticas (`h1`…`p`) + classes                    |
| `Link`                | `Link` do React Router (interno) ou `<a>` (externo)     |
| `styled()` / `sx`     | classes Tailwind + `clsx`                               |
| `useMediaQuery`       | breakpoints Tailwind (`w-full sm:w-96`) ou hook próprio |
| `@mui/icons-material` | `lucide-react`                                          |

## Animações

- Entrada/saída de popups e drawer: `transition` + estados `data-starting-style` / `data-ending-style` (canceláveis no meio).
- `Fade`/`Grow` equivalentes: `transition-opacity` / `transition-transform`.
- Sempre incluir `motion-reduce:transition-none` (ou `motion-reduce:animate-none`).
- Não usar `react-transition-group`.

## Acessibilidade

- Todo controle interativo com `focus-visible` visível.
- Ícone sozinho precisa de `aria-label`; ícone decorativo leva `aria-hidden="true"`.
- Contraste: texto `--color-ink` sobre `--color-brand-default` foi o par do tema original — validar ao introduzir novas combinações.
- Drawer com título acessível (`Drawer.Title` ou `aria-labelledby`).

## Classes condicionais

Usar `clsx` (dependência pequena e sem runtime de estilo). Não introduzir `tailwind-merge`/CVA sem necessidade comprovada.
