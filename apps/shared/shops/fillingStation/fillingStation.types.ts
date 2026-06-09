import { EItemType } from '@shared/inventory/inventory.const';

export type TFillingStationProduct = {
  img: any;
  emitId: keyof typeof EItemType;
  label: any;
  price: any;
  description: any;
  category: any;
  btnText: string;
  isAvailable: boolean;
  isChosen: boolean;
};
export type TFillingStationFuel = {
  title: string;
  subTitle: string;
  isAvailable: boolean;
  isChosen: boolean;
  emitId: string;
  price: number;
};
export type TFillingStationDispenser = {
  title: string;
  label: string;
  btnText: string;
  emitId: number;
  img: string;
  isAvailable: boolean;
  isChosen: boolean;
  meta: {
    colshapeId: string;
    vehId: number;
  };
};
