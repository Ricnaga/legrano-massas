import { MenuActionsType, type MenuState, menuReducerHandler } from '.';
import { categories } from './categories';

const buildState = (): MenuState => [
  {
    id: 'cat-1',
    category: 'Nhoque',
    items: [
      {
        id: 'item-1',
        name: 'Tradicional',
        price: 40,
        weight: '1kg',
        amount: 0,
        selected: false,
      },
    ],
  },
];

const payload = { categoryId: 'cat-1', itemId: 'item-1' };

describe('menuReducerHandler', () => {
  it('adiciona um item ao carrinho', () => {
    const state = menuReducerHandler(buildState(), {
      action: MenuActionsType.ADD_TO_CART,
      payload,
    });

    expect(state[0].items[0]).toMatchObject({ selected: true, amount: 1 });
  });

  it('incrementa a quantidade do item', () => {
    const added = menuReducerHandler(buildState(), {
      action: MenuActionsType.ADD_TO_CART,
      payload,
    });
    const incremented = menuReducerHandler(added, {
      action: MenuActionsType.ADD_AMOUNT,
      payload,
    });

    expect(incremented[0].items[0].amount).toBe(2);
  });

  it('desmarca o item quando a quantidade chega a zero', () => {
    const added = menuReducerHandler(buildState(), {
      action: MenuActionsType.ADD_TO_CART,
      payload,
    });
    const removed = menuReducerHandler(added, {
      action: MenuActionsType.REMOVE_FROM_CART,
      payload,
    });

    expect(removed[0].items[0]).toMatchObject({ selected: false, amount: 0 });
  });

  it('limpa o carrinho voltando para as categorias padrão', () => {
    const state = menuReducerHandler(buildState(), {
      action: MenuActionsType.CLEAR_CART,
      payload: { categoryId: null, itemId: null },
    });

    expect(state).toBe(categories);
  });

  it('mantém o estado em uma ação desconhecida', () => {
    const state = buildState();

    expect(
      menuReducerHandler(state, {
        action: 'UNKNOWN' as MenuActionsType,
        payload,
      }),
    ).toBe(state);
  });
});
