import { createContext, type ReactNode, useEffect } from 'react';
import { menuReducer } from './menuReducer';
import { saveCartItems } from './menuReducer/storage/localStorage';

type MenuContextProps = ReturnType<typeof menuReducer>;

export const MenuContext = createContext({} as MenuContextProps);

type MenuProviderProps = Partial<Record<'children', ReactNode>>;

export function MenuProvider({ children }: MenuProviderProps) {
  const menuProvider = menuReducer();
  const { menuState } = menuProvider.data;

  useEffect(() => {
    saveCartItems(menuState);
  }, [menuState]);

  return <MenuContext.Provider value={menuProvider}>{children}</MenuContext.Provider>;
}
