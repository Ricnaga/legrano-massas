import type { MenuReducerData } from '@application/menu/menuReducer';
import { renderWithProviders, screen, userEvent } from '@application/test/testing-library';
import { TopbarCartItems } from './TopbarCartItems';

const cartItems: Array<MenuReducerData> = [
  {
    id: 'cat-1',
    category: 'Nhoque',
    items: [
      {
        id: 'item-1',
        name: 'Tradicional',
        price: 10,
        weight: '1kg',
        amount: 2,
        selected: true,
      },
    ],
  },
];

const renderCart = (overrides: Partial<Parameters<typeof TopbarCartItems>[0]> = {}) =>
  renderWithProviders(
    <TopbarCartItems
      cartItems={cartItems}
      totalPrice="R$ 20,00"
      whatsAppText="pedido"
      addAmount={vi.fn()}
      removeAmount={vi.fn()}
      clearItems={vi.fn()}
      {...overrides}
    />,
  );

describe('Component: TopbarCartItems', () => {
  it('mostra itens, quantidade e total', () => {
    renderCart();

    expect(screen.getByText('Nhoque')).toBeInTheDocument();
    expect(screen.getByText('Tradicional')).toBeInTheDocument();
    expect(screen.getByText('x2')).toBeInTheDocument();
    expect(screen.getAllByText(/R\$\s*20,00/)).toHaveLength(2);
    expect(screen.getByText(/Total:\s*R\$\s*20,00/)).toBeInTheDocument();
  });

  it('dispara addAmount e removeAmount com os ids corretos', async () => {
    const addAmount = vi.fn();
    const removeAmount = vi.fn();
    renderCart({ addAmount, removeAmount });

    await userEvent.click(
      screen.getByRole('button', { name: 'Adicionar uma unidade de Tradicional' }),
    );
    expect(addAmount).toHaveBeenCalledWith('cat-1', 'item-1');

    await userEvent.click(
      screen.getByRole('button', { name: 'Remover uma unidade de Tradicional' }),
    );
    expect(removeAmount).toHaveBeenCalledWith('cat-1', 'item-1');
  });

  it('mostra o estado vazio', () => {
    renderCart({ cartItems: [] });

    expect(screen.getByText('Carrinho vazio!')).toBeInTheDocument();
  });

  it('limpa o carrinho e monta o link do WhatsApp', async () => {
    const clearItems = vi.fn();
    renderCart({ clearItems });

    await userEvent.click(screen.getByRole('button', { name: 'Limpar' }));
    expect(clearItems).toHaveBeenCalled();

    expect(screen.getByRole('link', { name: /me manda no zap/i })).toHaveAttribute(
      'href',
      'https://wa.me/5511910371645?text=pedido',
    );
  });
});
