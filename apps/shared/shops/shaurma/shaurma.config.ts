import { ShopCategories, ShopCategoriesNames } from '../shop.consts';

export const shaurmaConfig = {
  market: {
    categories: [
      {
        category: ShopCategories.all,
        label: ShopCategoriesNames[ShopCategories.all],
        icon: 'shaurma/all.svg',
      },
      {
        category: ShopCategories.drinks,
        label: ShopCategoriesNames[ShopCategories.drinks],
        icon: 'shaurma/drinks.svg',
      },
      {
        category: ShopCategories.eat,
        label: ShopCategoriesNames[ShopCategories.eat],
        icon: 'shaurma/food.svg',
      },
    ],
    logo: 'shaurma-logo.png',
    colorSchema: { main: '#BF2026' },
  },
  // items: new Array(
  //   EItemType.cola,
  //   EItemType.fries,
  //   EItemType.hamburger,
  //   EItemType.hotdog,
  //   EItemType.shawerma,
  //   EItemType.water,
  // ).map((v) => ({
  //   image: itemsImagesConfig[v],
  //   emitId: v,
  //   title: itemsInfo[v]["title"],
  //   price: itemsPrices[v],
  //   description: itemsInfo[v]["description"],
  //   category: itemsShopCategory[v],
  // })),
};
