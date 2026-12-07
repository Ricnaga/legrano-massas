---
name: security-review
description: Use when reviewing frontend code for security vulnerabilities or handling user data, links, storage and environment variables. Covers XSS, dangerouslySetInnerHTML, localStorage, VITE_ env exposure, external links, CSP, dependency supply chain and secrets. Trigger on keywords like "security", "vulnerability", "xss", "sanitization", "localStorage", "env", "VITE_", "secret", "csp", "noopener", "injection", "security review", "threat".
metadata:
  audience: staff-engineer, frontend-engineer, devops-engineer
  scope: security
  mode: review
---

# Security Review — Frontend estático

Referência de segurança para um SPA React (Vite) sem backend, com estado em `localStorage` e checkout via link externo.

## 1. XSS (Cross-Site Scripting)

React escapa texto por padrão em `{valor}`. O risco aparece quando se contorna isso.

```tsx
// ❌ Nunca com dados de usuário/API
<div dangerouslySetInnerHTML={{ __html: content }} />

// ✅ Preferir texto
<p>{content}</p>
```

- Evitar `dangerouslySetInnerHTML`; se inevitável, sanitizar (ex.: DOMPurify) e justificar.
- Nunca montar `href`/`src` com entrada não validada (`javascript:`).
- Não usar `eval`, `new Function` ou `setTimeout(string)`.

## 2. `localStorage`

O carrinho é persistido no cliente e pode ser adulterado — trate como **não confiável**.

```ts
// ✅ Leitura defensiva
export function getCartItems(): CartItem[] {
  if (typeof window === 'undefined') return DEFAULT_CART;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed = JSON.parse(raw);
    return isCartArray(parsed) ? parsed : DEFAULT_CART;
  } catch {
    return DEFAULT_CART;
  }
}
```

- Validar o formato após `JSON.parse` (não confiar no shape).
- Nunca armazenar token, senha ou PII em `localStorage`.
- `removeItem(STORAGE_KEY)` para limpar — nunca `localStorage.clear()` (apaga tudo do domínio).
- Quantidades/preços vindos do storage não devem ser usados para cobrança real (aqui não há pagamento).

## 3. Variáveis de ambiente

- `VITE_*` é **embutido no bundle e público**. Nunca colocar segredo.
- Segredos vivem em GitHub Secrets/Netlify env e nunca chegam ao cliente.
- `.env`/`.env.local` no `.gitignore`; `.env.example` só com chaves públicas.

## 4. Links externos

```tsx
<a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">
```

- `target="_blank"` sempre com `rel="noopener noreferrer"` (evita tabnabbing).
- Validar/whitelistar URLs externas montadas dinamicamente.

## 5. Dependências

- Manter lockfile e usar `--frozen-lockfile` no CI.
- Preferir poucas dependências pequenas (Base UI, lucide, clsx).
- Revisar scripts de pós-instalação de pacotes novos.
- Rodar auditoria de dependências periodicamente; tratar criticidade alta.

## 6. Conteúdo e privacidade

- Não logar dados pessoais de clientes (nome, telefone, endereço).
- Mensagem de WhatsApp é montada no cliente e visível ao usuário — não incluir dado sensível.
- Evitar telemetria/terceiros sem necessidade.

## 7. Cabeçalhos e CSP (Netlify)

Quando possível, definir headers no `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    X-Frame-Options = "DENY"
    Content-Security-Policy = "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'"
```

- Ajustar a CSP ao que o app realmente carrega (fontes, imagens).
- `unsafe-inline` em estilo pode ser necessário com Tailwind/fonte; evitar em `script-src`.

## 8. Formulários e input

- Validar no cliente por UX; lembrar que validação de cliente **não é** barreira de segurança.
- Normalizar antes de exibir/formatar.
- Não renderizar HTML de input.

## 9. Checklist de review

- [ ] Sem `dangerouslySetInnerHTML` sem sanitização.
- [ ] `localStorage` lido com validação e `try/catch`.
- [ ] `removeItem` em vez de `clear()`.
- [ ] Nenhum segredo em `VITE_*`.
- [ ] Links externos com `rel="noopener noreferrer"`.
- [ ] Sem PII em log, storage ou mensagem.
- [ ] Dependências novas justificadas.
- [ ] Headers/CSP avaliados na Netlify.

## 10. Referências cruzadas

- **`devops-workflow`** — secrets, env, headers na Netlify.
- **`code-review-checklist`** — severidade e formato de review.
