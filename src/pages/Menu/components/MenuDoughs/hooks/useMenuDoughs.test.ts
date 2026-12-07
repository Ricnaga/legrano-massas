import { MenuProvider } from '@application/menu';
import type { ResultHook } from '@shared/utils/types';
import { act, renderHook } from '@testing-library/react';
import { useMenuDoughs } from './useMenuDoughs';

let resultHook: ResultHook<typeof useMenuDoughs>;

describe('useMenuDoughs Hook', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useMenuDoughs(), {
      wrapper: MenuProvider,
    });
    resultHook = result;
  });

  it('adiciona um item ao carrinho', () => {
    const category = resultHook.current.data.menuState[0];
    const item = category.items[0];
    const spy = vi.spyOn(resultHook.current.functions, 'onAddItemToCart');

    act(() => resultHook.current.functions.onAddItemToCart(category.id, item.id));

    expect(spy).toHaveBeenCalledWith(category.id, item.id);
    expect(resultHook.current.data.menuState[0].items[0]).toMatchObject({
      selected: true,
      amount: 1,
    });
  });
});
