import { ShopCategories, ShopCategoriesNames } from '../shop.consts';

export const market24Config = {
  market: {
    categories: [
      {
        label: ShopCategoriesNames[ShopCategories.all],
        category: ShopCategories.all,
        icon: '247/all.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.eat],
        category: ShopCategories.eat,
        icon: '247/food.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.electro],
        category: ShopCategories.electro,
        icon: '247/electronics.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.tools],
        category: ShopCategories.tools,
        icon: '247/tools.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.other],
        category: ShopCategories.other,
        icon: '247/other.svg',
      },
    ],
    logo: 'all-day-logo.png',
    colorSchema: { main: '#2DBD65' },
  },
};
