import { getBRL } from '@shared/utils/number';
import { ShoppingCart } from 'lucide-react';
import { useMenuDoughs } from './hooks/useMenuDoughs';

const addButtonClass =
  'inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-ink-contrast transition-colors hover:bg-primary-dark disabled:cursor-default disabled:bg-primary-light disabled:opacity-100';

export function MenuDoughs() {
  const {
    data: { menuState },
    functions: { onAddItemToCart },
  } = useMenuDoughs();

  return (
    <div className="space-y-10">
      {menuState.map(({ id, category, items }) => {
        const headingId = `category-${id}`;

        return (
          <section key={id} aria-labelledby={headingId}>
            <h2
              id={headingId}
              className="text-center font-display text-3xl font-semibold tracking-wide text-primary sm:text-4xl"
            >
              {category}
            </h2>

            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="overflow-hidden rounded-card bg-brand-paper text-secondary shadow-lg"
                >
                  <img
                    src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=400"
                    alt="Em breve teremos imagens"
                    title="Em breve teremos imagens :)"
                    loading="lazy"
                    className="h-48 w-full object-cover"
                  />

                  <div className="space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold">{item.name}</h3>
                      <span className="text-sm">{item.weight}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onAddItemToCart(id, item.id)}
                        disabled={item.selected}
                        className={addButtonClass}
                      >
                        <ShoppingCart aria-hidden="true" size={16} />
                        {item.selected ? 'Adicionado' : 'Colocar'} no carrinho
                      </button>
                      <span className="font-semibold">{getBRL(item.price)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
