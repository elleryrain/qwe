import { VehicleColorsConfig } from '@shared/car/car.config';
import { VehicleModel } from '@shared/car/car.enum';

export const autoShopEvents = {
  getVehiclePosition: 'autoShopEvents:getVehiclePosition',
  placeAtStand: 'autoShopEvents:placeAtStand',
};

export const carsItems = {};

export const defaultCharacteristic = {
  title: null,
  value: null,
  measure: null,
  percentage: null,
};

export const defaultVehicleItem = {
  price: null,
  emitId: null,
  image: null,
  brand: null,
  model: null,
  characteristics: null,
  colors: {
    name: VehicleColorsConfig[0].description,
    list: VehicleColorsConfig.map((vehicle) => vehicle.hex),
  },
};

export const autoShopConfig = {
  colorSchema: { main: '#EC1B26' },
  headerImage: 'auto-shop-header.png',
  vehicles: [],
};
