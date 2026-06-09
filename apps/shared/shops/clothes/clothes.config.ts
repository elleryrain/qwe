import { BusinessPages } from '@shared/business/business.config';
import { itemsImagesConfig, itemsInfo, itemsPrices } from '@shared/inventory/inventory.config';
import { EItemType } from '@shared/inventory/inventory.const';

export const clothesRoutesName = {
  [BusinessPages.clothes_hat]: 'Голова',
  [BusinessPages.clothes_jacket]: 'Верх',
  [BusinessPages.clothes_pants]: 'Низ',
  [BusinessPages.clothes_shoes]: 'Обувь',
  [BusinessPages.clothes_glass]: 'Очки',
  [BusinessPages.clothes_watch]: 'Часы',
  [BusinessPages.clothes_bracelet]: 'Браслет',
  [BusinessPages.clothes_earrings]: 'Серьги',
  [BusinessPages.clothes_chain]: 'Аксессуары',
  [BusinessPages.clothes_gloves]: 'Перчатки',
};

export const clothesImages = {
  [BusinessPages.clothes_hat]: 'clothingStore/header.svg',
  [BusinessPages.clothes_jacket]: 'clothingStore/topClothes.svg',
  [BusinessPages.clothes_pants]: 'clothingStore/bottomClothes.svg',
  [BusinessPages.clothes_shoes]: 'clothingStore/shoes.svg',
  [BusinessPages.clothes_glass]: 'clothingStore/glasses.svg',
  [BusinessPages.clothes_watch]: 'clothingStore/watch.svg',
  [BusinessPages.clothes_bracelet]: 'clothingStore/bracelet.svg',
  [BusinessPages.clothes_earrings]: 'clothingStore/earrings.svg',
  [BusinessPages.clothes_chain]: 'clothingStore/accessories.svg',
  [BusinessPages.clothes_gloves]: 'clothingStore/gloves.svg',
};

export const defaultItemConfig = (v: keyof typeof EItemType) => ({
  image: itemsImagesConfig[v],
  title: itemsInfo[v]['title'],
  price: itemsPrices[v],
  emitId: v,
});

export const clothesDefaultConfig = {
  colorSchema: {
    main: '#FC4600',
    secondary: '#3C1100',
    additional: '#3C1100',
  },
  routes: [],
  schemas: {},
  headerImage: 'clothingStore-header.png',
  names: clothesRoutesName,
  images: clothesImages,
};

export const CameraPosTypes = {
  face: 'face',
  body: 'body',
};
