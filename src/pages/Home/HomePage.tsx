import logo from '@assets/logo.png';
import { HomeContacts } from './components/HomeContacts/HomeContacts';

export function HomePage() {
  return (
    <main className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-evenly gap-8 px-4 py-8">
      <img
        src={logo}
        alt="Logo do Legrano"
        className="max-h-[45vh] w-auto max-w-full object-contain"
      />
      <HomeContacts />
    </main>
  );
}
