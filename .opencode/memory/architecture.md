# Arquitetura

SPA React (CSR) com duas rotas, sem backend. O "checkout" é um link de WhatsApp montado a partir do carrinho.

## Estrutura de pastas

```text
src/
├── application/
│   ├── menu/
│   │   ├── index.tsx              # MenuProvider (Context)
│   │   ├── hooks/useMenuContext.ts
│   │   └── menuReducer/
│   │       ├── index.ts           # reducer + tipos + actions
│   │       ├── categories/        # dados do cardápio
│   │       └── storage/localStorage.ts
│   ├── routes/index.tsx           # BrowserRouter + Routes
│   ├── config.ts                  # import.meta.env
│   └── test/                      # setup + helpers de teste
├── pages/
│   ├── Home/
│   └── Menu/
├── shared/
│   ├── components/                # Topbar e derivados
│   └── utils/                     # tipos e formatação (BRL)
├── assets/
├── App.tsx
├── main.tsx
└── index.css
```

## Fluxo de estado

```text
categories (dados)
   └─> menuReducer (useReducer)  ← actions: ADD_TO_CART | ADD_AMOUNT | REMOVE_FROM_CART | CLEAR_CART
         └─> MenuProvider (Context: data + functions/dispatch)
               ├─> MenuPage / MenuDoughs  (seleciona itens e quantidades)
               └─> Topbar / TopbarCartItems (resumo, total, WhatsApp)
                     └─> localStorage (persistência)
```

- **Reducer puro:** não acessa `localStorage`. A persistência é feita no provider (efeito observando o estado) ou em um wrapper de dispatch.
- **Hidratação:** o estado inicial lê `getCartItems()`; se ausente/inválido, usa as categorias padrão.
- **Limpeza:** remover apenas a chave `VITE_STORAGE_KEY` (`removeItem`), nunca `localStorage.clear()`.

## Rotas

| Rota | Página |
| --- | --- |
| `/` | `HomePage` (logo + contatos) |
| `/menu` | `MenuPage` (cardápio + carrinho) |

Navegação interna sempre com `Link` do React Router (nunca `href` em link interno, para não recarregar a página).

## Checkout

`useTopbar` monta `whatsAppText` com categorias, itens, quantidades e total formatado em BRL. O botão abre `https://wa.me/<numero>?text=<texto>`. Não há pagamento nem API.

## Deploy

Netlify: build `pnpm build`, publish `dist/`, redirect `/* → /index.html` (SPA).
