import { TItemInfo } from '@eventsType/Inventory';
import { EClothesType, EInvenotyList, EInventoryApi, EModelType, InventoryTypes } from './inventory.enum';
import { GameCar } from '@server/fabrics/fabCars/base.car';
import { EItemType } from './inventory.const';

export type TMove = 'move' | 'replace';
export type TSexBelong = TSex | 'unisex';
export type TSex = 'male' | 'female';

export type TItemsKeys<T> = {
  [K in keyof typeof EItemType]: T;
};

export type TItemId = `${EInvenotyList}|${number}` | 'userTrade' | EInventoryApi.dropToStreet;

export type TItemProperty = {
  isDropable: boolean;
  isUseable: boolean;
  isShareable: boolean;
  name: string;
  image: string;
  title: string;
  description: string;
  condition: number;
  weight: number;
  quality: string;
  sex: string;
  text: string;
  role?: {
    text: string;
    url: string;
  };
};

export interface IItemConfig {
  id: number;
  type: (typeof EItemType)[keyof typeof EItemType];
  modelType: EModelType;
  clothesType?: EClothesType;
  property: TItemProperty;
  defaultData: TInventoryServerItem['data'];
  clip?: number;
  maxCount: number;
  func?: (player: IPlayer, ...args: any) => void;
}

export type TUserInventory = {
  inventory: TStorage;
  bag: TStorage;
  fast: TFastStorage;
  person: TStorage;
  cars: GameCar[];
  opendCar: string | null;
};

export type TStorage = {
  list: TInventoryServerItem[];
  type: InventoryTypes;
};

export type TPersonStorage = {
  list: TInventoryServerItem[];
  type: InventoryTypes;
};

export type TFastStorage = {
  list: TFastItem[];
  type: InventoryTypes;
};

export type TPersonItem = {
  id: number;
  position: number;
  data: {
    configId: number;
  };
};

export type TFastItem = {
  id: string;
  position: number;
  link: {
    configId: number;
    id: string;
  };
};

export type TInvSettingsElem = {
  emitId: keyof TInvSettingsConfig;
  type: 'boolean' | 'range';
  value: boolean | number;
  title: string;
  min?: number;
  max?: number;
  step?: number;
};

export type TInvSettingEntity = {
  emitId: keyof TInvSettingsConfig;
  value: boolean | number;
};

export type TInvSettingsConfig = {
  isWeight: boolean;
  isQuantity: boolean;
  isNames: boolean;
  isPerson: boolean;
  isCondition: boolean;
  blur: number;
  centerDarkness: number;
  edgeDarkness: number;
};

export type TInventoryServerItem = {
  id: string;
  disabled?: boolean;
  data?: {
    maxClip?: number;
    metaData?: {
      configId: number;
      count?: number;
      condition?: number;
      quality?: number;
      modelHash?: string;
      life?: number;
      clip?: number;
      store?: TInventoryServerItem[];
      armor?: number;
    };
  };
  type?: (typeof EItemType)[keyof typeof EItemType];
  modelType?: EModelType;
  clothesType?: EClothesType;
};

export type TInventoryFrontItem = {
  id: number;
  elem: null | TItemInfo;
  position: number;
  disabled?: boolean;
  role?: {
    text: string;
    url: string;
  };
};

export type TDispatchCallback<T extends string> = (arg0: TDispatchArgs<T>) => void;

export type TDispatchArgs<T extends string> = {
  fromType: T;
  toType: T;
  fromId: number;
  toId: number;
};

export type TDispatchData = {
  fromList: TInventoryServerItem[] | TFastItem[];
  fromId: number;
  fromSlot: TInventoryServerItem;
  toList: TInventoryServerItem[] | TFastItem[];
  toId: number;
  toSlot: TInventoryServerItem;
};

export type FastLink = {
  id: number;
};

export type TClothe = {
  masks: number;
  torsos: number;
  legs: number;
  shoes: number;
  accessories: number;
  undershirts: number;
  body_armor: number;
  tops: number;
};

export type TProp = {
  hats: number;
  glasses: number;
  ears: number;
  watches: number;
  bracelets: number;
};

export type TDressUp = {
  clothesdlc?: Partial<TClothe> & { name: string };
  clothes?: Partial<TClothe>;
  propsdlc?: Partial<TProp> & { name: string };
  props?: Partial<TProp>;
};

export type TDressUpConfig = Record<string, TDressUp>;
