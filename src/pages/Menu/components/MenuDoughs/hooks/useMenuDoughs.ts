import { useMenuContext } from '@application/menu/hooks/useMenuContext';
import { MenuActionsType } from '@application/menu/menuReducer';

export const useMenuDoughs = () => {
  const {
    data: { menuState },
    functions: { dispatchMenu },
  } = useMenuContext();

  const onAddItemToCart = (categoryId: string, itemId: string) =>
    dispatchMenu({
      action: MenuActionsType.ADD_TO_CART,
      payload: { categoryId, itemId },
    });

  return {
    data: { menuState },
    functions: { onAddItemToCart },
  };
};
