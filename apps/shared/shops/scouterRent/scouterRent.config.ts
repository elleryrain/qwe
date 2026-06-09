import { hashTypesByModel, VehicleModel } from '@shared/car/car.enum';

export const vehicleRentConfig = {
  // workLvl: 25,
  route: 'vehicle-rent',
  vehicles: [
    {
      hourlyPayment: 250,
      vehicleRate: 'Стандарт',
      availableLvl: 1,
      vehicleImg: 'inductor.png',
      vehicleInfo: {
        vehicleBrand: 'Велосипед',
        vehicleSpawnModel: hashTypesByModel[VehicleModel.inductor],
        vehicleModel: 'Электрический',
      },
      emitId: '1',
    },
  ],
  colorSchema: {
    main: '#FCE000',
    secondary: '#C5A000',
  },
  header: {
    title: 'Аренда мопедов',
    img: 'vehicleRentalLogo.svg',
  },
  bgimg: '',
  rentalPeriod: [1, 2, 4],
};
