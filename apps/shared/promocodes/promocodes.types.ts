import { TPromocodeFunc } from './promocodes.enums';

export type TPromocodeDB = {
  cash: number;
  donate: number;
  func: TPromocodeFunc;
};
