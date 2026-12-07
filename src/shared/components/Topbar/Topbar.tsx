import { Drawer } from '@base-ui/react/drawer';
import { ShoppingCart, X } from 'lucide-react';
import { useTopbar } from './hooks/useTopbar';
import { TopbarCartItems } from './TopbarCartItems/TopbarCartItems';
import { TopbarNav } from './TopbarNav/TopbarNav';

export function Topbar() {
  const {
    data: { cartItemsLength, addedItemsToCart, isOpenDrawer, totalPrice, whatsAppText },
    functions: {
      openDrawer,
      closeDrawer,
      addAmountToCartItem,
      removeAmountToCartItem,
      clearItemsFromCart,
    },
  } = useTopbar();

  return (
    <header className="sticky top-0 z-40 bg-brand-paper shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:px-4">
        <div className="flex flex-1 items-center">
          <TopbarNav />
        </div>

        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Abrir carrinho (${cartItemsLength} itens)`}
          className="relative rounded-full p-2 text-secondary transition-colors hover:bg-secondary/10 active:bg-secondary/20"
        >
          <ShoppingCart aria-hidden="true" size={28} />
          {cartItemsLength > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold leading-5 text-ink-contrast"
            >
              {cartItemsLength}
            </span>
          )}
        </button>

        <Drawer.Root
          open={isOpenDrawer}
          onOpenChange={(open) => (open ? openDrawer() : closeDrawer())}
          swipeDirection="right"
        >
          <Drawer.Portal>
            <Drawer.Backdrop className="fixed inset-0 z-40 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] [--backdrop-opacity:0.45] data-[swiping]:duration-0 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
            <Drawer.Viewport className="fixed inset-0 z-50 flex justify-end">
              <Drawer.Popup className="h-full w-full max-w-md overflow-y-auto overscroll-contain bg-brand-paper text-secondary shadow-2xl outline-none transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] [transform:translateX(var(--drawer-swipe-movement-x))] data-[swiping]:select-none data-[swiping]:duration-0 data-[starting-style]:[transform:translateX(100%)] data-[ending-style]:[transform:translateX(100%)] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)]">
                <Drawer.Content className="flex min-h-full flex-col">
                  <div className="flex items-center justify-between gap-2 border-b border-secondary/20 px-4 py-3">
                    <Drawer.Title className="font-display text-2xl font-semibold">
                      Seu carrinho
                    </Drawer.Title>
                    <Drawer.Close
                      aria-label="Fechar carrinho"
                      className="rounded-full p-2 text-secondary transition-colors hover:bg-secondary/10"
                    >
                      <X aria-hidden="true" size={22} />
                    </Drawer.Close>
                  </div>

                  <TopbarCartItems
                    whatsAppText={whatsAppText}
                    totalPrice={totalPrice}
                    cartItems={addedItemsToCart}
                    addAmount={addAmountToCartItem}
                    removeAmount={removeAmountToCartItem}
                    clearItems={clearItemsFromCart}
                  />
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </header>
  );
}
