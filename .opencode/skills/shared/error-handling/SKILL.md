---
name: error-handling
description: Use when handling failures in Legrano UI or data flow. Covers React error boundaries, Next.js error.tsx, user-facing error states, safe async handlers, and when to log. Trigger on keywords like "error", "error handling", "exception", "boundary", "error.tsx", "fallback", "catch", "throw", "loading state", "retry", "recovery".
---

# Error Handling — Legrano

O projeto é um app Next.js sem backend próprio. O foco é **não quebrar a UI** e
dar feedback claro ao usuário.

## Estratégias por contexto

### 1. Erro de renderização → Error Boundary

Erros lançados durante o render de um Client Component são capturados pelo
`error.tsx` da rota (ou por um Error Boundary customizado).

```tsx
// app/(screen)/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h1>Algo deu errado</h1>
      <p>Tente novamente em instantes.</p>
      <button onClick={reset}>Tentar novamente</button>
    </main>
  );
}
```

Regras:

- `error.tsx` precisa de `'use client'`.
- Não exponha `error.message` cru para o usuário em produção.
- Sempre ofereça uma ação de recuperação (`reset`/voltar).

### 2. Erro em evento/ação → try/catch + estado de erro

```tsx
'use client';
import { useState } from 'react';

export function SaveButton() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  async function handleClick() {
    setStatus('loading');
    try {
      await save();
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <button onClick={handleClick} disabled={status === 'loading'}>
        Salvar
      </button>
      {status === 'error' && <p role="alert">Não foi possível salvar.</p>}
    </>
  );
}
```

- Use um estado explícito (`idle | loading | success | error`), não vários
  booleanos soltos.
- Mensagem de erro visível e acessível (`role="alert"`).

### 3. Dados externos → valide antes de renderizar

- Trate resposta vazia, formato inesperado e falha de rede.
- Não use `any` para "resolver" o formato; valide/normalize.
- Tenha um fallback visual (placeholder/empty state) quando não houver dado.

### 4. localStorage

- Acesso só no cliente (effect/evento), nunca no topo do módulo.
- `JSON.parse` pode lançar: envolva em `try/catch` e use um valor padrão.

```ts
function readStoredState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
```

## O que não fazer

- ❌ `catch {}` vazio engolindo o erro sem feedback.
- ❌ Mostrar stack trace ou detalhe técnico ao usuário.
- ❌ Deixar a UI em loading para sempre quando a ação falha.
- ❌ Lançar erro dentro de Server Component sem `error.tsx` na rota.
- ❌ Usar `process.env` para decidir mensagem em runtime no cliente sem
  variável `NEXT_PUBLIC_*`.

## Quando logar

- No cliente, log mínimo e sem dados sensíveis (não logue tokens, storage
  inteiro ou dados pessoais).
- Em produção, prefira o mecanismo da Vercel/Next (ex.: `error.digest`) a
  `console.log` extensivo.
