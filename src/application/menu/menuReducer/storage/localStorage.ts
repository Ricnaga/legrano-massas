import { STORAGE_KEY } from '@application/config';
import type { MenuState } from '..';

export const saveCartItems = (cartItems: MenuState) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));

export const getCartItems = (): MenuState | null => {
  const localCartItems = localStorage.getItem(STORAGE_KEY);
  return localCartItems ? JSON.parse(localCartItems) : null;
};

export const removeCartItems = () => localStorage.removeItem(STORAGE_KEY);
