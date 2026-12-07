import { MenuProvider } from '@application/menu';
import { RouterProvider } from '@application/routes';
import { Topbar } from '@shared/components/Topbar/Topbar';

export function App() {
  return (
    <MenuProvider>
      <RouterProvider>
        <Topbar />
      </RouterProvider>
    </MenuProvider>
  );
}
