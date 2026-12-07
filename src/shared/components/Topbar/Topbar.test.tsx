import { renderWithProviders, screen, userEvent } from '@application/test/testing-library';
import { Topbar } from './Topbar';

describe('Component: Topbar', () => {
  it('renderiza a navegação e abre o carrinho vazio', async () => {
    renderWithProviders(<Topbar />);

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Menu' })).toHaveAttribute('href', '/menu');

    await userEvent.click(screen.getByRole('button', { name: /abrir carrinho/i }));

    expect(await screen.findByRole('dialog', { name: 'Seu carrinho' })).toBeInTheDocument();
    expect(screen.getByText('Carrinho vazio!')).toBeInTheDocument();
  });
});
