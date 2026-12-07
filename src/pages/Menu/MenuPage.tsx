import { MenuDoughs } from './components/MenuDoughs/MenuDoughs';

export function MenuPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="sr-only">Cardápio Legrano</h1>
      <MenuDoughs />
    </main>
  );
}
