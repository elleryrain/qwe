export enum EParkingTag {
  autoshcoole1 = 'autoshcoole1',
  impound1 = 'impound1',
  garbageJob1 = 'garbageJob1',
  autobusJob1 = 'autobusJob1',
  global = 'global',
  rent1 = 'rent1',
  rent2 = 'rent2',
  rent3 = 'rent3',
  rent4 = 'rent4',
  rent5 = 'rent5',
  house_city_1 = 'house_city_1',
  house_city_2 = 'house_city_2',
  vehicleShop1 = 'vehicleShop1',
  expeditorJob1 = 'expeditorJob1',
  apartments_1_200 = 'apartments_1_200',
  apartments_201_400 = 'apartments_201_400',
  apartments_401_580 = 'apartments_401_580',
  apartments_581_600 = 'apartments_581_600',
  apartments_601_620 = 'apartments_601_620',
  apartments_621_780 = 'apartments_621_780',
  apartments_781_1000 = 'apartments_781_1000',
  apartments_1001_1180 = 'apartments_1001_1180',
  police = 'police',
  fsb = 'fsb',
  ess = 'ess',
  army = 'army',
  city_service = 'city_service',
  gov = 'gov',
}

export type TFractionTag = Extract<EParkingTag, EParkingTag.fsb | EParkingTag.ess | EParkingTag.army | EParkingTag.city_service>;

export type TApartmentTag = Extract<
  EParkingTag,
  | EParkingTag.apartments_1_200
  | EParkingTag.apartments_201_400
  | EParkingTag.apartments_401_580
  | EParkingTag.apartments_581_600
  | EParkingTag.apartments_601_620
  | EParkingTag.apartments_621_780
  | EParkingTag.apartments_781_1000
  | EParkingTag.apartments_1001_1180
>;

export const HouseYardRanges: Record<TApartmentTag, [number, number]> = {
  [EParkingTag.apartments_1_200]: [1, 200],
  [EParkingTag.apartments_201_400]: [201, 400],
  [EParkingTag.apartments_401_580]: [401, 580],
  [EParkingTag.apartments_581_600]: [581, 600],
  [EParkingTag.apartments_601_620]: [601, 620],
  [EParkingTag.apartments_621_780]: [621, 780],
  [EParkingTag.apartments_781_1000]: [781, 1000],
  [EParkingTag.apartments_1001_1180]: [1001, 1180],
};

export enum EParkingType {
  all = 'all',
  job = 'job',
  fraction = 'fraction',
  person = 'person',
}
