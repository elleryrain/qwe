import { ParkingPlaceFabric } from '@server/fabrics/fabParking';
import { TPaymentTypes } from '@shared/bank/bank.types';
import { vehicleColors } from '@shared/car/car.conts';
import { VehicleModel } from '@shared/car/car.enum';
import { EItemType } from '@shared/inventory/inventory.const';
import { BarberBeard, BarberEyebrows, BarberFemaleHair, BarberMaleHair } from '@shared/shops/barber/barber.config';
import { FSFuelsTypes } from '@shared/shops/fillingStation/fillingStation.config';
import { BusinessPages } from './business.config';
import { hairColorConfig } from '@shared/characterEdit/characterEdit.config';

export type TBusinessBuy = {
  type: TPaymentTypes;
};

export type TVehicleShopBuy = TBusinessBuy & {
  vehicleModel: keyof typeof VehicleModel;
  vehicleColor: keyof typeof vehicleColors;
};

export type TGameItemBuy = TBusinessBuy & {
  item: keyof typeof EItemType;
};

export type TClotheShopBuy = TBusinessBuy & {
  clothes: (keyof typeof EItemType)[];
};

export type TFillingStationBuy = TBusinessBuy & {
  items: (keyof typeof EItemType)[];
  gasAmount: number;
  gasType: keyof typeof FSFuelsTypes;
  vehId: string;
};

export type TBarberShopBuy = TBusinessBuy & {
  basket: {
    type: keyof typeof BarberBeard | keyof typeof BarberEyebrows | keyof typeof BarberFemaleHair | keyof typeof BarberMaleHair;
    color: keyof typeof hairColorConfig;
    page: (typeof BusinessPages)[keyof typeof BusinessPages];
  }[];
};

export type TClothesShopBuy = TBusinessBuy & {
  basket: {
    type: keyof typeof EItemType;
    page: (typeof BusinessPages)[keyof typeof BusinessPages];
  }[];
};
