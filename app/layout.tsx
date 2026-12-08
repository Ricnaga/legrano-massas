import type { Metadata } from 'next';
import { Karla } from 'next/font/google';
import './application/theme/global.css';
import { Container } from './shared/components';
import { Contacts, BottomBar } from './shared/components/@legrano';
import { ClientProviders } from './contexts/compose/ClientProviders';

const karla = Karla({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Legrano',
  description: ' | Massas artesanais',
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-br">
      <body className={karla.className}>
        <Container>
          <ClientProviders>
            <Contacts />
            {children}
            <BottomBar />
          </ClientProviders>
        </Container>
      </body>
    </html>
  );
}
