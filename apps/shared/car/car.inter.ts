import { Car as _Car } from '@server/modules/db/entities';
import { TInventoryServerItem } from '@shared/inventory/inventory.type';

export interface ICurTrunk {
  id: number;
  storage: TInventoryServerItem[];
}

export type TGameCar = Omit<
  _Car,
  | 'trunk'
  | 'trunk_id'
  | 'owner_id'
  | 'owner'
  | 'fraction'
  | 'fraction_id'
  | 'rental_start'
  | 'rental_end'
  | 'rental'
  | 'car_type'
  | 'car_type_id'
  | 'is_parked_in_house_yard'
  | 'is_parked_in_fraction'
> & {
  mods: ICarMod[];
  lock: boolean;
  bell_lock: boolean;
  max_speed: number;
  fuel_consumption: number;
  car_type_id: number;
  car_type: string;
  car_brand: string;
};

export type TGameCarConfig = Pick<TGameCar, 'max_speed' | 'fuel_consumption'> & {
  price: number;
  img: string;
  name: string;
};

export type TGameCarDefault = Pick<
  TGameCar,
  | 'dirt_level'
  | 'bell_lock'
  | 'color'
  | 'fuel'
  | 'is_impounded'
  | 'key'
  | 'lock'
  | 'max_speed'
  | 'mods'
  | 'plate'
  | 'registered'
  | 'way'
  | 'fuel_consumption'
>;

type TOwnerCar = Pick<_Car, 'owner_id' | 'is_parked_in_house_yard'> & { lastEnter: Date | null };
type TTrunkCar = Pick<_Car, 'trunk_id'>;
type TRentalCarType = Omit<TOwnerCar, 'is_parked_in_house_yard' | 'lastEnter'> & Pick<_Car, 'rental' | 'rental_end' | 'rental_start'>;
type TFractionCarType = TTrunkCar & Pick<_Car, 'fraction_id'>;

export type TPersonCar = TGameCar & TOwnerCar & TTrunkCar;
export type TRentalCar = TGameCar & TRentalCarType;
export type TFractionCar = TGameCar & TFractionCarType & { lastEnter: Date | null; is_parked_in_fraction: boolean };
export type TJobCar = TGameCar & Omit<TOwnerCar, 'is_parked_in_house_yard' | 'lastEnter'>;

export interface ICarMod {
  modType: string;
  value: number;
}
