import { STORAGE_KEY } from '@application/config';
import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MenuProvider } from '.';
import { useMenuContext } from './hooks/useMenuContext';
import { MenuActionsType } from './menuReducer';

type StoredCart = Array<{
  id: string;
  items: Array<{ id: string; selected: boolean; amount: number }>;
}>;

const wrapper = ({ children }: { children: ReactNode }) => <MenuProvider>{children}</MenuProvider>;

describe('MenuProvider', () => {
  it('persiste o estado do carrinho no localStorage', () => {
    const { result } = renderHook(() => useMenuContext(), { wrapper });
    const category = result.current.data.menuState[0];
    const item = category.items[0];

    act(() => {
      result.current.functions.dispatchMenu({
        action: MenuActionsType.ADD_TO_CART,
        payload: { categoryId: category.id, itemId: item.id },
      });
    });

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as StoredCart;
    const storedCategory = stored.find((entry) => entry.id === category.id);

    expect(storedCategory?.items.find((entry) => entry.id === item.id)).toMatchObject({
      selected: true,
      amount: 1,
    });
  });
});
