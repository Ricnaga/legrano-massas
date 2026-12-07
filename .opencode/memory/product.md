# Produto — Legrano Culinária Artesanal

## Visão

Site institucional/catálogo de massas artesanais. O visitante conhece a marca na Home e monta o pedido no cardápio; o pedido é enviado pelo WhatsApp (sem checkout online, sem backend, sem pagamento).

## Páginas

| Rota    | Conteúdo                                                      |
| ------- | ------------------------------------------------------------- |
| `/`     | Logo, apresentação e contatos (Instagram, Facebook, WhatsApp) |
| `/menu` | Cardápio por categoria + carrinho e resumo do pedido          |

## Cardápio (categorias)

- Canelone tradicional
- Lasanha
- Massa para lasanha
- Nhoque
- Ravioli
- Rondele
- Talharim

Cada categoria define itens, descrição, preço e imagem. Dados em `src/application/menu/menuReducer/categories/`.

## Carrinho

- Ações: adicionar item, aumentar quantidade, remover item, limpar carrinho.
- Persistido em `localStorage` na chave definida por `VITE_STORAGE_KEY`.
- Resumo mostra itens, quantidades e total em BRL.

## Checkout (WhatsApp)

- Número: **+55 11 91037-1645** (`5511910371645`).
- Link: `https://wa.me/5511910371645?text=<mensagem>`.
- Mensagem: categorias, itens, quantidades e total formatado em BRL.
- Não há API, autenticação, pagamento ou pedido salvo no servidor.

## Contatos e marca

- Nome: **Legrano — Culinária Artesanal**.
- Fonte display: **Ibarra Real Nova**.
- Paleta: verdes/oliva (`#6c844c`), tons de papel (`#e1e4bc`), dourado (`#d0b474`), marrom (`#5a4b2a`), terracota (`#c74213`).
- Redes: Instagram, Facebook e WhatsApp na Home.

## Público e uso

- Majoritariamente **mobile** (pedido pelo celular). Layout mobile-first; o carrinho abre como drawer lateral em telas pequenas e maiores.
- Idioma: **pt-BR**.

## Deploy

- Netlify, build `pnpm build`, publish `dist/`, redirect SPA `/* → /index.html`.
- Sem variáveis secretas; apenas `VITE_STORAGE_KEY` (pública).
