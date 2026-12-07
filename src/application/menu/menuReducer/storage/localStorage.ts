import { STORAGE_KEY } from '@application/config';
import type { MenuState } from '..';

type StoredItem = MenuState[number]['items'][number];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isStoredItem = (value: unknown): value is StoredItem =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.price === 'number' &&
  typeof value.weight === 'string' &&
  typeof value.amount === 'number' &&
  typeof value.selected === 'boolean';

const isMenuCategory = (value: unknown): value is MenuState[number] =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.category === 'string' &&
  Array.isArray(value.items) &&
  value.items.every(isStoredItem);

const isMenuState = (value: unknown): value is MenuState =>
  Array.isArray(value) && value.every(isMenuCategory);

export const saveCartItems = (cartItems: MenuState) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));

export const getCartItems = (): MenuState | null => {
  const localCartItems = localStorage.getItem(STORAGE_KEY);

  if (!localCartItems) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(localCartItems);
    return isMenuState(parsed) ? parsed : null;
  } catch {
    // Storage corrompido: a hidratação cai nas categorias padrão.
    return null;
  }
};

export const removeCartItems = () => localStorage.removeItem(STORAGE_KEY);
