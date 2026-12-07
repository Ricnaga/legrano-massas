import { lazy, type ReactNode, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { HomePage } from '../../pages/Home/HomePage';

const MenuPage = lazy(() =>
  import('../../pages/Menu/MenuPage').then((module) => ({ default: module.MenuPage })),
);

function PageFallback() {
  return (
    <main className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4">
      <p role="status" className="font-display text-xl text-ink">
        Carregando cardápio…
      </p>
    </main>
  );
}

function AllRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </Suspense>
  );
}

type RouterProviderProps = Partial<Record<'children', ReactNode>>;

export function RouterProvider({ children }: RouterProviderProps) {
  return (
    <BrowserRouter>
      {children}
      <AllRoutes />
    </BrowserRouter>
  );
}
