---
name: code-review-checklist
description: Use when reviewing code, PRs or changes in Legrano, providing feedback, or checking code quality. Covers severity levels, review checklist for Next.js/React/TypeScript/vanilla-extract, accessibility, performance and anti-patterns. Trigger on keywords like "review", "code review", "pr review", "pull request", "feedback", "checklist", "quality", "audit".
---

# Code Review Checklist — Legrano

Guia para o `staff-engineer` revisar mudanças em um app Next.js + React +
TypeScript + vanilla-extract, sem backend próprio.

## Severity levels

### 🔴 Critical — bloqueia o merge

Bug, regressão, falha de segurança ou violação de padrão estrutural.

```text
🔴 CRITICAL: [problema]

[por que é crítico]

Sugestão: [correção]
```

### 🟡 Warning — resolver ou justificar

Code smell, problema de performance/acessibilidade ou melhoria importante que
não bloqueia imediatamente.

```text
🟡 WARNING: [problema]

[impacto]

Sugestão: [alternativa]
```

### 💭 Nit — opcional

Estilo, nome ou preferência. Não bloqueia.

```text
💭 NIT: [sugestão]
```

## Checklist

### 1. Correção

- [ ] A mudança faz o que se propõe e cobre o caso de borda?
- [ ] Estados de loading, vazio e erro estão tratados?
- [ ] Nada quebrou em `pnpm typecheck`, `pnpm lint` e `pnpm test`?
- [ ] O comportamento em SSR e no cliente é consistente?

### 2. Next.js / React

- [ ] Server vs Client Component está correto?
- [ ] `'use client'` está na folha interativa, não no topo da página?
- [ ] `next/dynamic({ ssr: false })` está dentro de Client Component?
- [ ] `localStorage`/`window` só são acessados no cliente (effect/evento)?
- [ ] Dependências de hooks corretas? `key` estável em listas?
- [ ] Não há re-render ou cálculo desnecessário evidente?
- [ ] `next/image`/`next/font` usados quando aplicável?

### 3. TypeScript

- [ ] Tipos explícitos e corretos? `any` evitado?
- [ ] Estado fortemente tipado (objeto único ou discriminated union)?
- [ ] Props e retornos de hooks tipados?
- [ ] Nenhum `as` perigoso escondendo erro de tipo?

### 4. vanilla-extract / estilos

- [ ] Estilos em `*.css.ts`, não inline?
- [ ] Tokens do tema reutilizados em vez de valores mágicos?
- [ ] Sem Tailwind, CSS Modules ou Styled Components?
- [ ] Nomes de classes/variantes consistentes com o componente?
- [ ] Layout responsivo e sem overflow em telas pequenas?

### 5. Acessibilidade

- [ ] HTML semântico (`button`, `nav`, `main`, headings em ordem)?
- [ ] Elementos interativos acessíveis por teclado e com rótulo?
- [ ] `aria-*` usados corretamente (sem redundância)?
- [ ] Contraste e foco visível adequados?
- [ ] Imagens com `alt` apropriado (ou vazio se decorativas)?

### 6. Performance

- [ ] Componentes pesados carregados sob demanda?
- [ ] Novas dependências impactam o bundle de forma justificável?
- [ ] Listeners/timers/subscriptions são limpos?
- [ ] Evita trabalho repetido em render?

### 7. Testes

- [ ] A mudança tem teste quando aplicável?
- [ ] O teste valida comportamento (role/label/texto), não implementação?
- [ ] Snapshots foram atualizados e revisados intencionalmente?
- [ ] Nenhum teste dependente de ordem ou de estado global?

### 8. Segurança e repositório

- [ ] Nenhum secret, token ou `.env` versionado?
- [ ] Conteúdo dinâmico é renderizado com escape do React (sem
      `dangerouslySetInnerHTML` sem sanitização)?
- [ ] `.github/` só foi alterado pelo escopo de DevOps?
- [ ] `pnpm-lock.yaml` consistente com o `package.json`?

### 9. Reutilização

- [ ] Já existe componente/hook/util equivalente em `app/shared`?
- [ ] A lógica duplicada poderia ser centralizada (sem abstração prematura)?
- [ ] A estrutura de pastas segue o padrão do projeto?

## Formato de review

1. **Resumo** — o que a mudança faz.
2. **Problemas** — bloqueadores com severidade.
3. **Sugestões** — melhorias opcionais.
4. **Elogios** — o que ficou bom.

## Anti-patterns comuns neste projeto

- ❌ `localStorage` no topo do módulo (quebra SSR).
- ❌ `ssr: false` em Server Component.
- ❌ Estilo inline ou Tailwind no lugar de `*.css.ts`.
- ❌ Componente novo que já existe em `app/shared/components`.
- ❌ `any` para "resolver" erro de tipo.
- ❌ Snapshot atualizado sem revisar o diff.
