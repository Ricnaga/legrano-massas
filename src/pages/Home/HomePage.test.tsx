import { renderWithProviders, screen } from '@application/test/testing-library';
import { HomePage } from './HomePage';

describe('Page: HomePage', () => {
  it('renderiza a logo e os contatos', () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByAltText('Logo do Legrano')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '(11) 91037-1645' })).toHaveAttribute(
      'href',
      'https://wa.me/5511910371645',
    );
    expect(screen.getByRole('link', { name: '@legrano_' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/legrano_',
    );
    expect(screen.getByRole('link', { name: 'legrano.culinariaartesanal' })).toHaveAttribute(
      'href',
      'https://pt-br.facebook.com/legrano.culinariaartesanal',
    );
  });
});
