import { useReducer } from 'react';
import { categories } from './categories';
import { getCartItems } from './storage/localStorage';

export type MenuReducerData = {
  id: string;
  category: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    weight: string;
    amount: number;
    selected: boolean;
  }>;
};

export enum MenuActionsType {
  ADD_TO_CART = 'ADD_TO_CART',
  ADD_AMOUNT = 'ADD_AMOUNT',
  REMOVE_FROM_CART = 'REMOVE_FROM_CART',
  CLEAR_CART = 'CLEAR_CART',
}

export type MenuState = Array<MenuReducerData>;

export type MenuAction = {
  action: MenuActionsType;
  payload: Record<'categoryId' | 'itemId', string | null>;
};

export const menuReducerHandler = (
  state: MenuState,
  { action, payload }: MenuAction,
): MenuState => {
  switch (action) {
    case MenuActionsType.ADD_TO_CART:
      return state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) =>
                item.id === payload.itemId ? { ...item, selected: true, amount: 1 } : item,
              ),
            }
          : selectedState,
      );

    case MenuActionsType.ADD_AMOUNT:
      return state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) =>
                item.id === payload.itemId ? { ...item, amount: item.amount + 1 } : item,
              ),
            }
          : selectedState,
      );

    case MenuActionsType.REMOVE_FROM_CART:
      return state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) => {
                if (item.id !== payload.itemId) {
                  return item;
                }

                if (item.amount - 1 > 0) {
                  return { ...item, amount: item.amount - 1 };
                }

                return { ...item, amount: 0, selected: false };
              }),
            }
          : selectedState,
      );

    case MenuActionsType.CLEAR_CART:
      return categories;

    default:
      return state;
  }
};

export const menuReducer = () => {
  const [menuState, dispatch] = useReducer(menuReducerHandler, undefined, () => {
    return getCartItems() ?? categories;
  });

  return {
    data: {
      menuState,
    },
    functions: {
      dispatchMenu: dispatch,
    },
  };
};
