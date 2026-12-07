import type { MenuReducerData } from '@application/menu/menuReducer';
import { getBRL } from '@shared/utils/number';
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';

type TopbarCartItemsProps = Record<'cartItems', Array<MenuReducerData>> &
  Record<'addAmount' | 'removeAmount', (categoryId: string, itemId: string) => void> &
  Record<'totalPrice' | 'whatsAppText', string> & {
    clearItems: () => void;
  };

const iconButtonClass =
  'rounded-full p-1.5 text-secondary transition-colors hover:bg-secondary/10 active:bg-secondary/20';

export function TopbarCartItems({
  cartItems,
  totalPrice,
  whatsAppText,
  addAmount,
  removeAmount,
  clearItems,
}: TopbarCartItemsProps) {
  if (!cartItems.length) {
    return (
      <div className="flex flex-1 items-center justify-center px-6">
        <p className="text-center font-display text-2xl text-secondary">Carrinho vazio!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex-1 space-y-5">
        {cartItems.map(({ category, id, items }) => (
          <section key={id} aria-label={category}>
            <h3 className="text-center font-display text-xl font-semibold text-secondary">
              {category}
            </h3>
            <ul className="mt-2 space-y-2">
              {items.map((item) => (
                <li key={item.id} className="rounded-card bg-white/60 p-3 shadow-sm">
                  <p className="font-medium text-secondary">{item.name}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => addAmount(id, item.id)}
                        aria-label={`Adicionar uma unidade de ${item.name}`}
                        className={iconButtonClass}
                      >
                        <Plus aria-hidden="true" size={18} />
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold text-secondary">
                        x{item.amount}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeAmount(id, item.id)}
                        aria-label={`Remover uma unidade de ${item.name}`}
                        className={iconButtonClass}
                      >
                        <Minus aria-hidden="true" size={18} />
                      </button>
                    </div>
                    <span className="font-semibold text-secondary">
                      {getBRL(item.price * item.amount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="space-y-3 border-t border-secondary/20 pt-3">
        <p className="text-center font-display text-xl font-semibold text-secondary">
          Total: {totalPrice}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={clearItems}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-3 py-2 text-sm font-semibold text-ink transition-[filter] hover:brightness-110 focus-visible:outline-ink"
          >
            <Trash2 aria-hidden="true" size={18} />
            Limpar
          </button>
          <a
            href={`https://wa.me/5511910371645?text=${whatsAppText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-default px-3 py-2 text-sm font-semibold text-ink transition-[filter] hover:brightness-110 focus-visible:outline-ink"
          >
            <MessageCircle aria-hidden="true" size={18} />
            Me manda no zap
          </a>
        </div>
      </div>
    </div>
  );
}
