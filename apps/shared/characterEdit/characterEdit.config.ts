import { clotheRoutes, faceEmits, hairRoutes, routes, skinEmits, skinVariants } from './characterEdit.const';

export const appearanceTypes = {
  headOverlay: 'headOverlay',
  faceFeatures: 'faceFeatures',
  headBlendData: 'headBlendData',
  hair: 'hair',

  eyeColor: 'eyeColor',
  attachColor: 'attachColor',
  eyeBrowsColor: 'eyeBrowsColor',
  beardColor: 'beardColor',

  componentVariants: 'componentVariants',
  componentVariantsDlc: 'componentVariantsDlc',

  prop: 'prop',
  propDlc: 'propDlc',

  decorator: 'decorator',
};

export const genList = [
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 42, 43, 44].map((i) => ({
    emitId: `${i}`,
    image: `fathers/image${i}.png`,
  })),
  ...[21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 21, 45].map((i) => ({
    emitId: `${i}`,
    image: `mothers/image${i}.png`,
  })),
];

const routesConfig = [routes.clothe, routes.face, routes.hair, routes.skin];

const namesConfig = {
  clothe: 'одежда',
  face: 'лицо',
  hair: 'волосы',
  skin: 'кожа',
};

const imagesConfig = {
  clothe: 'clothes.svg',
  face: 'face.svg',
  hair: 'hair.svg',
  skin: 'skin.svg',
};

export const eyeColorsConfig = {
  '#3B543F': 13,
  '#8391B3': 8,
  '#446B88': 7,
  '#7C4923': 5,
  '#614429': 4,
  '#794104': 6,
  '#6A6A6A': 2,
  '#C811AF': 9,
  '#D4D101': 25,
  '#4B10C7': 11,
};

export const hairColorConfig = {
  '#201F1F': 1,
  '#272624': 2,
  '#322923': 3,
  '#3A271C': 4,
  '#46280B': 5,
  '#582D0A': 6,
  '#70380A': 7,
  '#6D411F': 8,
  '#6B482B': 9,
  '#6E533D': 10,
  '#786246': 11,
  '#91804D': 12,
  '#B09D64': 13,
  '#A68A37': 14,
  '#CCA74A': 15,
  '#C5A65D': 16,
  '#746046': 17,
  '#512A23': 18,
  '#5B261A': 19,
  '#611D12': 20,
  '#6F190D': 21,
};

const faceConfig = {
  colorIndex: 0,
  listConfig: {
    index: Array(19).fill({ initialRange: 0 }),
    list: [
      {
        emitId: faceEmits.noseWidth,
        title: 'Ширина носа',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
      {
        emitId: faceEmits.noseTip,
        title: 'Высота носа',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Выше', 'Ниже'],
      },
      {
        emitId: faceEmits.noseLength,
        title: 'Длина кончика носа',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Короче', 'Длиннее'],
      },
      {
        emitId: faceEmits.nosePeak,
        title: 'Длина носа',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Длиннее', 'Короче'],
      },
      {
        emitId: faceEmits.noseBoneCurveness,
        title: 'Глубина переносицы',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Наружу', 'Внутрь'],
      },
      {
        emitId: faceEmits.noseBoneTwist,
        title: 'Кривизна носа',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Вправо', 'Влево'],
      },
      {
        emitId: faceEmits.eyeBrowsX,
        title: 'Высота бровей',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Выше', 'Ниже'],
      },
      {
        emitId: faceEmits.eyeBrowsZ,
        title: 'Глубина бровей',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Внутрь', 'Наружу'],
      },
      {
        emitId: faceEmits.cheekBones,
        title: 'Высота скул',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Выше', 'Ниже'],
      },
      {
        emitId: faceEmits.cheekSizeBones,
        title: 'Ширина скул',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
      {
        emitId: faceEmits.cheekWidthBones,
        title: 'Глубина щёк',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Наружу', 'Внутрь'],
      },
      {
        emitId: faceEmits.lipThick,
        title: 'Толщина губ',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Шире', 'Уже'],
      },
      {
        emitId: faceEmits.jawWidth,
        title: 'Ширина челюсти',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
      {
        emitId: faceEmits.jawShape,
        title: 'Форма челюсти',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
      {
        emitId: faceEmits.chinBone,
        title: 'Высота подбородка',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Выше', 'Ниже'],
      },
      {
        emitId: faceEmits.chinLen,
        title: 'Глубина подбородка',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Внутрь', 'Наружу'],
      },
      {
        emitId: faceEmits.chinShape,
        title: 'Форма подбородка',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
      {
        emitId: faceEmits.chinHole,
        title: 'Выступ подбородка',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Наружу', 'Внутрь'],
      },
      {
        emitId: faceEmits.neckWidth,
        title: 'Шея',
        minRange: -1,
        maxRange: 1,
        step: 0.01,
        labels: ['Уже', 'Шире'],
      },
    ],
  },
  colors: {
    name: 'Цвет глаз',
    list: [...Object.keys(eyeColorsConfig)],
  },
};

export const hairMaleList = [
  0, 1, 2, 5, 6, 7, 8, 9, 20, 26, 30, 31, 33, 35, 39, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 57, 58, 59, 60, 62, 63, 64, 67, 69, 71, 72, 73,
].map((i) => ({
  emitId: `${i}`,
  image: `fathers/hairs/${i}.png`,
}));

export const beardMaleList = [
  ...[
    ...Array(29)
      .fill(null)
      .map((_, i) => i),
    255,
  ].map((_, i) => ({
    emitId: `${i}`,
    image: `beards/${i}.png`,
  })),
];
export const eyebrowsMaleList = [
  ...[
    ...Array(33)
      .fill(null)
      .map((_, i) => i),
    255,
  ].map((i, _) => ({
    emitId: String(i),
    image: `eyebrows/${i}.png`,
  })),
];

const hairMaleConfig = {
  colorIndex: 0,
  listConfig: {
    index: Object.keys(hairRoutes).map((i) => ({
      route: i,
      index: 0,
    })),
    list: [
      {
        route: 'Волосы',
        list: hairMaleList,
      },
      {
        route: 'Щетина',
        list: beardMaleList,
      },
      {
        route: 'Брови',
        list: eyebrowsMaleList,
      },
    ],
  },
  colors: {
    name: 'Цвет',
    list: [...Object.keys(hairColorConfig)],
  },
};

export const hairFemaleList = new Array(38)
  .fill(null)
  .map((obj, i) => {
    if (i === 24) return null;
    return { emitId: `${i}`, image: `mothers/hairs/${i}.png` };
  })
  .filter((el) => el !== null);

export const eyebrowsFemaleList = [
  ...[
    ...Array(33)
      .fill(null)
      .map((v, i) => i),
    255,
  ].map((i, _) => ({
    emitId: `${i}`,
    image: `eyebrows/${i}.png`,
  })),
];

const hairFemaleConfig = {
  colorIndex: 0,
  listConfig: {
    index: [
      {
        route: 'Брови',
        index: 0,
      },
      {
        route: 'Волосы',
        index: 0,
      },
    ],
    list: [
      {
        route: 'Волосы',
        list: hairFemaleList,
      },
      {
        route: 'Брови',
        list: eyebrowsFemaleList,
      },
    ],
  },
  colors: {
    name: 'Цвет',
    list: [...Object.keys(hairColorConfig)],
  },
};

export const clotheMaleConfig = {
  listConfig: {
    index: Object.keys(clotheRoutes).map((v, i) => ({
      name: v,
      index: 0,
    })),
    list: [
      [clotheRoutes.Верх, 'up'],
      [clotheRoutes.Низ, 'down'],
      [clotheRoutes.Обувь, 'boot'],
    ].map((v, _) => ({
      name: v[0],
      list: [1, 2, 3].map((j, _) => ({
        emitId: `${v[1]}${j}`,
        image: `fathers/clothes/${v[1]}${j}.png`,
      })),
    })),
  },
};

export const clotheFemaleConfig = {
  listConfig: {
    index: Object.keys(clotheRoutes).map((v, i) => ({
      name: v,
      index: 0,
    })),
    list: [
      [clotheRoutes.Верх, 'up'],
      [clotheRoutes.Низ, 'down'],
      [clotheRoutes.Обувь, 'boot'],
    ].map((v, _) => ({
      name: v[0],
      list: [1, 2, 3].map((j, _) => ({
        emitId: `${v[1]}${j}`,
        image: `mothers/clothes/${v[1]}${j}.png`,
      })),
    })),
  },
};

const skinConfig = {
  listConfig: {
    index: Array(8).fill(0),
    list: [
      [skinEmits.blemishes, 'Пятна'],
      [skinEmits.ageing, 'Возраст'],
      [skinEmits.sundamage, 'Урон от солнца'],
      [skinEmits.skinattach, 'Веснушки'],
    ].map((v, i) => ({
      emitId: v[0],
      label: v[1],
      variants: skinVariants[v[0]],
    })),
  },
};

export const registerConfig = {
  fileds: ['firstName', 'lastName', 'age', 'city'],
  fieldsNames: {
    firstName: 'Имя',
    lastName: 'Фамилия',
    age: 'Возраст',
    city: 'город',
  },
  fieldsTypes: {
    firstName: {
      type: 'string',
      min: 2,
      max: 20,
    },
    lastName: {
      type: 'string',
      min: 4,
      max: 25,
    },
    age: {
      type: 'number',
      min: 18,
      max: 90,
    },
    city: {
      type: 'string',
      min: 4,
      max: 25,
    },
  },
};

export const charMaleConfig = {
  routes: routesConfig,
  names: namesConfig,
  images: imagesConfig,
  schemas: {
    face: faceConfig,
    hair: hairMaleConfig,
    skin: skinConfig,
    clothe: clotheMaleConfig,
  },
  register: registerConfig,
};

export const charFemaleConfing = {
  routes: routesConfig,
  names: namesConfig,
  images: imagesConfig,
  schemas: {
    face: faceConfig,
    hair: hairFemaleConfig,
    skin: skinConfig,
    clothe: clotheFemaleConfig,
  },
  register: registerConfig,
};
