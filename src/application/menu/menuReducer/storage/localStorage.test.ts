import { STORAGE_KEY } from '@application/config';
import type { MenuState } from '..';
import { getCartItems, removeCartItems, saveCartItems } from './localStorage';

const validState: MenuState = [
  {
    id: 'cat-1',
    category: 'Nhoque',
    items: [
      {
        id: 'item-1',
        name: 'Tradicional',
        price: 40,
        weight: '1kg',
        amount: 2,
        selected: true,
      },
    ],
  },
];

describe('localStorage do carrinho', () => {
  it('salva e recupera um estado válido', () => {
    saveCartItems(validState);

    expect(getCartItems()).toEqual(validState);
  });

  it('retorna null quando não há nada salvo', () => {
    expect(getCartItems()).toBeNull();
  });

  it('retorna null para JSON inválido', () => {
    localStorage.setItem(STORAGE_KEY, '{invalido');

    expect(getCartItems()).toBeNull();
  });

  it('retorna null para um formato inesperado', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart: [] }));

    expect(getCartItems()).toBeNull();
  });

  it('remove apenas a chave do carrinho', () => {
    saveCartItems(validState);
    localStorage.setItem('outra-chave', 'mantida');

    removeCartItems();

    expect(getCartItems()).toBeNull();
    expect(localStorage.getItem('outra-chave')).toBe('mantida');

    localStorage.removeItem('outra-chave');
  });
});
