import { renderWithProviders, screen } from '@application/test/testing-library';
import { MenuPage } from './MenuPage';

describe('Page: MenuPage', () => {
  it('renderiza as categorias do cardápio', () => {
    renderWithProviders(<MenuPage />);

    expect(screen.getByRole('heading', { name: 'Cardápio Legrano' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(10);
  });
});
