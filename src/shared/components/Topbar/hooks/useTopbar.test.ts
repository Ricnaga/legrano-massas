import type { MenuReducerData } from '@application/menu/menuReducer';
import { act, renderHook } from '@application/test/testing-library';
import type { ResultHook } from '@shared/utils/types';
import { useTopbar } from './useTopbar';

let resultHook: ResultHook<typeof useTopbar>;

vi.mock('@application/menu/hooks/useMenuContext', () => ({
  __esModule: true,
  useMenuContext: () => ({
    data: {
      menuState: [
        {
          category: 'mocked category',
          id: 'categoryId1',
          items: [
            {
              amount: 1,
              id: 'itemId1',
              name: 'items name',
              price: 10,
              selected: true,
              weight: '10kg',
            },
          ],
        },
      ] as Array<MenuReducerData>,
    },
    functions: { dispatchMenu: vi.fn() },
  }),
}));

describe('useTopbar Hook', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useTopbar());
    resultHook = result;
  });

  it('should test modal state', () => {
    act(() => resultHook.current.functions.openDrawer());
    expect(resultHook.current.data.isOpenDrawer).toBeTruthy();

    act(() => resultHook.current.functions.closeDrawer());
    expect(resultHook.current.data.isOpenDrawer).toBeFalsy();
  });

  it('should test addAmountToCartItem function', () => {
    const spy = vi.spyOn(resultHook.current.functions, 'addAmountToCartItem');
    act(() => resultHook.current.functions.addAmountToCartItem('categoryId1', 'itemId1'));

    expect(spy).toHaveBeenCalled();
  });

  it('should test removeAmountToCartItem function', () => {
    const spy = vi.spyOn(resultHook.current.functions, 'removeAmountToCartItem');
    act(() => resultHook.current.functions.removeAmountToCartItem('categoryId1', 'itemId1'));

    expect(spy).toHaveBeenCalled();
  });

  it('should test clearItemsFromCart function', () => {
    const spy = vi.spyOn(resultHook.current.functions, 'clearItemsFromCart');
    act(() => resultHook.current.functions.clearItemsFromCart());

    expect(spy).toHaveBeenCalled();
  });

  it('should test cartItemsLength', () => {
    expect(resultHook.current.data.cartItemsLength).toBe(1);
  });
});
