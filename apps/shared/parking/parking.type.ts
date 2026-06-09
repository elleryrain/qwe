import { EParkingTag, EParkingType } from './parking.enum';

export type TParkingPlace = {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  type: EParkingType;
  tag?: EParkingTag;
  fraction?: string | number;
};
