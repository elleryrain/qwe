import { characterLocation } from '@shared/characterEdit/characterEdit.type';
import { TClotheConfig } from './types';
import { EItemType } from '@shared/inventory/inventory.const';

export const defaultClothe: TClotheConfig = {
  male: {
    top: EItemType.standartMaleTop1,
    down: EItemType.standartMaleDown1,
    shoes: EItemType.standartMaleBoot1,
  },
  female: {
    top: EItemType.standartFemaleTop1,
    down: EItemType.standartFemaleDown1,
    shoes: EItemType.standartFemaleBoot1,
  },
};

export const hairRoutesToConfig = {
  Брови: 'face',
  Щетина: 'face',
  Волосы: 'haircut',
};

export const hairRoutesToConfigEmits = {
  Брови: 'eyeBrowsType',
  Щетина: 'beardType',
  Волосы: 'type',
};

export const cameraTypes = {
  head: 'head',
  body: 'body',
};

export const LocToCamera: Record<characterLocation, string> = {
  face: cameraTypes.head,
  hair: cameraTypes.head,
  skin: cameraTypes.head,
  clothe: cameraTypes.body,
  gen: cameraTypes.head,
};
