import { renderWithProviders, screen, userEvent } from '@application/test/testing-library';
import { MenuDoughs } from './MenuDoughs';

describe('Components: MenuDoughs', () => {
  it('adiciona um item ao carrinho', async () => {
    renderWithProviders(<MenuDoughs />);

    expect(screen.getAllByText('Colocar no carrinho').length).toBeGreaterThan(0);

    await userEvent.click(screen.getAllByText('Colocar no carrinho')[0]);

    expect(screen.getByText('Adicionado no carrinho')).toBeInTheDocument();
  });
});
