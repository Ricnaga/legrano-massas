import { STORAGE_KEY } from '@/app/application/data/environment';
import { Dispatch, PropsWithChildren, ProviderProps, useReducer } from 'react';
import { categories } from '../data';

export type MenuItems = {
  id: string;
  name: string;
  price: number | string;
  weight: string;
  amount: number;
  selected: boolean;
  categoryId?: string;
};

export type MenuReducerType = {
  id: string;
  category: string;
  items: Array<MenuItems>;
};

export enum MenuActionsType {
  ADD_TO_CART = 'ADD_TO_CART',
  ADD_AMOUNT = 'ADD_AMOUNT',
  REMOVE_FROM_CART = 'REMOVE_FROM_CART',
  CLEAR_CART = 'CLEAR_CART',
}

export type MenuState = Array<MenuReducerType>;

type MenuActions = {
  action: MenuActionsType;
  payload: {
    categoryId?: string;
    itemId: string | null;
  };
};

const saveCartItems = (selectedCartItems: Array<MenuReducerType>) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedCartItems));

const getCartItems = (): Array<MenuReducerType> | null => {
  const localCartItems = localStorage.getItem(STORAGE_KEY);
  return localCartItems ? JSON.parse(localCartItems) : null;
};

const updateCartItems = (updatedCartItems: Array<MenuReducerType>) => {
  localStorage.removeItem(STORAGE_KEY);
  saveCartItems(updatedCartItems);
};

const clearCartItems = () => localStorage.clear();

const reducer = (state: MenuState, { action, payload }: MenuActions) => {
  switch (action) {
    case MenuActionsType.ADD_TO_CART: {
      const addedItemToCart = state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) =>
                item.id === payload.itemId
                  ? { ...item, selected: true, amount: 1 }
                  : item,
              ),
            }
          : selectedState,
      );
      saveCartItems(addedItemToCart);
      return addedItemToCart;
    }
    case MenuActionsType.ADD_AMOUNT: {
      const addedAmountToItems = state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) =>
                item.id === payload.itemId
                  ? { ...item, amount: item.amount + 1 }
                  : item,
              ),
            }
          : selectedState,
      );
      updateCartItems(addedAmountToItems);
      return addedAmountToItems;
    }
    case MenuActionsType.REMOVE_FROM_CART: {
      const filteredCartItems = state.map((selectedState) =>
        selectedState.id === payload.categoryId
          ? {
              ...selectedState,
              items: selectedState.items.map((item) => {
                if (item.id === payload.itemId && item.amount - 1 > 0) {
                  return { ...item, amount: item.amount - 1 };
                }

                if (item.id === payload.itemId && item.amount - 1 === 0) {
                  return { ...item, amount: 0, selected: false };
                }

                return item;
              }),
            }
          : selectedState,
      );
      updateCartItems(filteredCartItems);
      return filteredCartItems;
    }
    case MenuActionsType.CLEAR_CART:
      clearCartItems();
      return categories;
    default:
      return state;
  }
};

const getInitialState = (fallback: MenuState): MenuState => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  return getCartItems() || fallback;
};

export type MenuContextProps = {
  state: MenuState;
  dispatch: Dispatch<MenuActions>;
};

export const useMenuProvider = (baseProps: PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, categories, getInitialState);

  const providerProps: ProviderProps<MenuContextProps> = {
    ...baseProps,
    value: {
      state,
      dispatch,
    },
  };

  return { providerProps };
};
