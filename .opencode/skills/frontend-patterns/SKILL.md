---
name: frontend-patterns
description: Use when building OR reviewing frontend interfaces with React, Tailwind 4 and Base UI. Covers component reuse, design tokens, semantic HTML, accessibility, responsive design and visual consistency. For design decisions (tokens, wireframes, prototypes) use designer-ux-ui instead. Trigger on keywords like "ui", "interface", "frontend", "tailwind", "base ui", "semantic html", "accessibility", "a11y", "responsive", "mobile first", "visual consistency", "audit", "review", "html", "wcag".
metadata:
  audience: frontend-engineer, staff-engineer
  scope: frontend
  mode: implementation-review
---

# Frontend Patterns — Interfaces Web/Mobile

Referência de padrões de construção de interfaces com **React + Tailwind 4 + Base UI** neste projeto.

> Esta skill é uma referência de implementação e revisão, **não um conjunto de regras absolutas**. Use o bom senso contextual; quando um critério conflitar com o contexto real, documente a decisão.

## 1. Objetivo

Definir padrões gerais de construção de interfaces frontend: consistência visual, uso correto de UI Kit / Design System, HTML semântico, acessibilidade e responsividade — em qualquer plataforma (web e mobile).

## 2. Agentes autorizados

| Agente | Papel |
|---|---|
| `frontend-engineer` | Consulta durante desenvolvimento e refatoração de interfaces |
| `staff-engineer` | Consulta durante auditorias e revisões de UI |

> **Acesso**: por contexto (trigger no `description`) — não há bloqueio por permissão. A pasta em que a skill vive indica **ownership** (quem a mantém), não audience. Agent fora do domínio deve delegar ao dono.

## 3. Quando consultar

- **Desenvolvimento (frontend-engineer):** ao construir telas, componentes visuais ou integrar com UI Kit / Design System.
- **Revisão (staff-engineer):** auditorias de UI, revisões de PRs com impacto visual/estrutural, validação de acessibilidade e responsividade.

## 4. Regras

### 4.1 Componentes do projeto e Base UI primeiro

- ✅ Reutilizar componentes de `src/shared/components/` antes de criar outro.
- ✅ Usar **Base UI** para comportamento complexo (drawer, dialog, popover, menu): foco, ARIA e teclado já resolvidos.
- ✅ Usar elementos nativos (`button`, `input`, `select`, `a`) com Tailwind quando o comportamento padrão basta — é mais leve que um componente headless.
- ✅ Estilizar Base UI por `className` e estados `data-*`, sem reimplementar o comportamento.
- ❌ Não reimplementar foco/ARIA/scroll lock que o Base UI já entrega.
- ❌ Não importar UI kit externo (MUI, Bootstrap) — o projeto é Tailwind + Base UI.

### 4.2 Consistência visual

- ✅ Usar **tokens** de `@theme` (`--color-*`, `--font-*`, `--radius-*`) — nunca valores soltos.
- ✅ Reutilizar a escala de espaçamento nativa do Tailwind; evitar números mágicos.
- ✅ Seguir o padrão visual existente nas telas vizinhas.
- ✅ Usar `clsx` para classes condicionais; não concatenar strings na mão.
- ❌ Não introduzir cor, fonte ou espaçamento fora dos tokens do projeto.

### 4.3 HTML semântico

Usar elementos semânticos conforme o propósito — e nunca substituí-los por `div` sem necessidade.

- ✅ `header`, `main`, `nav`, `section`, `article`, `aside`, `footer` para landmarks/estrutura.
- ✅ `button` para ações, `a` para navegação, `label` para campos, `ul/ol/li` para listas, `table` para dados tabulares.
- ✅ `<h1>–<h6>` para hierarquia de títulos.
- ❌ Não usar `div` com `onClick` no lugar de `button`/`a` (perde foco e acessibilidade de teclado).
- ❌ Não fazer "div soup": `div` dentro de `div` para expressar estrutura que tem elemento semântico próprio.

### 4.4 Acessibilidade (a11y)

- ✅ Todo campo de formulário com `<label>` associado.
- ✅ Elementos interativos alcançáveis e operáveis por teclado.
- ✅ Contraste suficiente (baseline WCAG AA).
- ✅ `aria-*` quando o elemento nativo não cobre a semântica necessária (ex: `aria-expanded`, `role="alert"`).
- ✅ Estados de foco visíveis.
- ❌ Não depender de cor como único indicador de estado/erro.
- ❌ Não usar `aria-label` para substituir texto visível quando o texto visível existe.

### 4.5 Responsividade

- ✅ Mobile-first: desenhar/construir para a menor viewport e escalar.
- ✅ Breakpoints e grids fluidas do design system; evitar media queries ad-hoc.
- ✅ Touch targets adequados (≥ 44×44px no mobile, quando aplicável).
- ✅ Texto e layout não quebram em larguras extremas (viewport pequeno/amplo).
- ❌ Não fixar larguras que não escalam (`width: 900px` etc.) sem necessidade.
- ❌ Não assumir que desktop é o único contexto.

### 4.6 Mobile vs Desktop

- ✅ Considerar as diferenças de interação: toque vs mouse/teclado, densidade, hover vs tap.
- ✅ Usar breakpoints Tailwind (`sm:`, `md:`, `lg:`) para adaptar layout e tamanho de alvos.
- ✅ Hover apenas como reforço; a ação principal deve funcionar sem hover.
- ❌ Não assumir hover em telas de toque.
- ⚠️ Compartilhar lógica/tokens sempre; variar o componente visual quando a interação exigir.

## 5. Critérios de Decisão

Tabela condição → ação. Referência, não regra absoluta:

| Condição observada | Ação sugerida |
|---|---|
| Existe componente equivalente em `src/shared` | Reutilizar; estender por composição se pontual |
| Comportamento complexo (drawer, dialog, menu) | Usar Base UI |
| Comportamento nativo simples (botão, link, input) | Usar elemento nativo + Tailwind |
| Elemento semântico substituído por `div` sem motivo | Restaurar o elemento semântico |
| Valor visual fora dos tokens | Substituir pelo token de `@theme` |
| Interativo sem suporte de teclado/foco | Usar elemento/role adequado e `focus-visible` |
| Estilo via `style`/CSS-in-JS | Migrar para classes Tailwind |
| Interface sem considerar viewport pequena | Aplicar mobile-first e breakpoints Tailwind |

## 6. Exemplos Positivos

- Reutilizar o componente de botão do projeto em vez de recriar classes em cada tela.
- Base UI `Drawer` para o carrinho, com foco, ESC e scroll lock resolvidos pela lib.
- Estrutura com `nav`/`main`/`footer` e listas com `ul/ol/li`.
- Input com `<label htmlFor>` associado e erro textual (não só cor).
- Layout mobile-first com breakpoints Tailwind e alvos de toque ≥ 44px.

## 7. Exemplos Negativos

- `<div onClick={...}>` no lugar de `<button>` (perde teclado e foco).
- "Div soup" para estrutura que deveria usar `section`/`article`/`table`.
- `style={{ color: '#d0b474' }}` em vez de token/classe.
- Erro indicado somente por cor.
- Largura fixa que quebra em viewport pequena.
- Reimplementar drawer/dialog sem Base UI (perde a11y e gestos).

## 8. Referências cruzadas

- **`react-patterns`** — padrões de componentes React (composição, hooks, estado, renderização).
- **`designer-ux-ui`** — design tokens, design system e decisões visuais (consultar o agent `designer-ux-ui` ao criar telas).
- **`react-patterns`** — componentes React, composição e estado.
- **`code-review-checklist`** — checklist genérico de revisão (cross-cutting, inclui a11y).
