import { BusinessServices } from '@shared/business/business.config';

export const FSFuelsTypes = {
  [BusinessServices.filling_station_92]: '92',
  [BusinessServices.filling_station_95]: '95',
  [BusinessServices.filling_station_disel]: 'gisel',
  [BusinessServices.filling_station_electro]: 'electro',
};

export const FSFulesNames = {
  [BusinessServices.filling_station_92]: 'АИ 92',
  [BusinessServices.filling_station_95]: 'АИ 95',
  [BusinessServices.filling_station_disel]: 'ДТ',
  [BusinessServices.filling_station_electro]: 'Электро',
};

// export const FSProductsConfig = [
//   EItemType.chocolate,
//   EItemType.gasoline,
//   EItemType.tool_kit
// ].map((v) =>
//   ({
//     title: itemsInfo[v]['title'],
//     label: `${itemsPrices[v]}`,
//     img: itemsImagesConfig[v],
//     btnText: 'Купить',
//     isAvailable: true,
//     isChosen: false,
//     emitId: v,
//     price: itemsPrices[v]
//   })
// );

// export const FSFuelsConfig = [
//   ...Object.keys(FSFuelsTypes).map(f => ({
//     title: FSFulesNames[f],
//     subTitle: `50 л/руб.`,
//     isAvailable: true,
//     isChosen: false,
//     emitId: f,
//     price: 50
//   }))
// ];

export const FSColorSchema = {
  main: '#0079C2', //header, success screen title, filled gas, chosen button, filling state
  background: '#0B1C26',
  empty: '#1A2D38', //filler and slider empty parts
  itemBackground: '#2B4656',

  title: '#FFFFFF', //title of modal
  subTitle: '#5D869E', //category, filled text,
  itemName: '#FFFFFF',
  chosenFont: '#FFFFFF',
  itemBtnFont: '#FFFFFF',
  menuFont: '#5D869E',
  stateFont: '#00426D',

  checkMark: '#FFFFFF',
  card: '#6AB1DB',
  cash: '#BEDB78',

  chosenStatus: '#0079C2',
  availableStatus: '#FFFFFF',
  unavailableStatus: '#FF4E4E',

  availableBtn: '#446D86',
  unavailableBtn: '#1E3340',
};

export const FSConfig = {
  colorSchema: FSColorSchema,
  products: null, // FSProductsConfig,
  fuels: null, //FSFuelsConfig,
  dispensers: [],
};

export const fsDefaultDispancerConfig = {
  title: 'Колонка',
  label: 'Недоступна',
  btnText: 'Выбрать',
  emitId: null,
  img: 'images/organizations/gas-station/car.png',
  isAvailable: false,
  isChosen: false,
  meta: {
    colshapeId: null,
    vehId: null,
  },
};
