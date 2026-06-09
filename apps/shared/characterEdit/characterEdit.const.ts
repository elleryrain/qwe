import { EItemType } from '../../shared/inventory/inventory.const';

export const CharacterEditEvents = {
  characterCreationOnLoad: 'CharacterEditEvents:characterCreationOnLoad',
  characterCreationSave: 'CharacterEditEvents:characterCreationSave',
  characterBarberSave: 'CharacterEditEvents:characterBarberSave',
  characterSetAppearence: 'CharacterEditEvents:characterSetAppearence',
  characterSetProp: 'CharacterEditEvents:characerSetProp',
  characterSetComponent: 'CharacterEditEvents:characterSetComponent',
  characterSetClothe: 'CharacterEditEvents:characterSetClothe',
  resetBeard: 'CharacterEditEvents:resetBeard',
  resetEyebrows: 'CharacterEditEvents:resetEyebrows',
  resetHaircut: 'CharacterEditEvents:resetHaircut',
};
export const faceEmits = {
  noseWidth: 'noseWidth',
  noseTip: 'noseTip',
  nosePeak: 'nosePeak',
  noseLength: 'noseLength',
  noseBoneTwist: 'noseBoneTwist',
  noseBoneCurveness: 'noseBoneCurveness',
  eyeBrowsX: 'eyeBrowsX',
  eyeBrowsZ: 'eyeBrowsZ',
  cheekBones: 'cheekBones',
  cheekSizeBones: 'cheekSizeBones',
  cheekWidthBones: 'cheekWidthBones',
  lipThick: 'lipThick',
  jawWidth: 'jawWidth',
  jawShape: 'jawShape',
  neckWidth: 'neckWidth',
  chinBone: 'chinBone',
  chinLen: 'chinLen',
  chinShape: 'chinShape',
  chinHole: 'chinHole',
};
export const skinEmits = {
  sundamage: 'sundamage',
  blemishes: 'blemishes',
  ageing: 'ageing',
  makeup: 'makeup',
  blush: 'blush',
  complexion: 'complexion',
  lipstick: 'lipstick',
  skinattach: 'skinattach',
};
export const componentVariants = {
  masks: 'masks',
  hairStyle: 'hairStyle',
  torsos: 'torsos',
  legs: 'legs',
  bagPar: 'bagPar',
  shoes: 'shoes',
  accessories: 'accessories',
  undershirts: 'undershirts',
  bodyArmor: 'bodyArmor',
  decals: 'decals',
  tops: 'tops',
};
export const clothesTypesToIds = {
  head: 0,
  masks: 1,
  hair_styles: 2,
  torsos: 3,
  legs: 4,
  bag_par: 5,
  shoes: 6,
  accessories: 7,
  undershirts: 8,
  body_armor: 9,
  decals: 10,
  tops: 11,
};
export const propsTypesToIds = {
  hats: 0,
  glasses: 1,
  ears: 2,
  watches: 6,
  bracelets: 7,
};
export const ApperanceCategoryDBToIds = {
  eyes: {
    wide: 11,
    color: -1,
  },
  face: {
    noseTip: 4,
    nosePeak: 1,
    eyebrowsX: 6,
    eyebrowsZ: 7,
    noseWidth: 0,
    noseLength: 2,
    noseBoneTwist: 5,
    noseBoneCurveness: 3,
  },
  eyebrows: {
    type: 2,
  },
  haircut: {
    type: 2,
  },
  beard: {
    type: 1,
  },
  blend_data: {
    sex: 'male',
    skinId: 0,
    skinmix: 0,
    shapemix: 0.5,
    shapeFirstId: 0,
    shapeSecondId: 0,
  },
  skin: {
    color: 40,
    blush: 5,
    ageing: 3,
    makeup: 4,
    lipstick: 8,
    blemishes: 0,
    sundamage: 7,
    skinattach: 9,
  },
  cheek: {
    sizeBones: 10,
    cheekBones: 8,
    widthBones: 9,
  },
  lip: {
    thick: 12,
  },
  jaw: {
    shape: 14,
    width: 13,
  },
  chin: {
    len: 16,
    bone: 15,
    hole: 18,
    shape: 17,
  },
  clothe: {
    top: 11,
    down: 4,
    shoes: 6,
  },
};
export const routes = {
  face: 'face',
  hair: 'hair',
  skin: 'skin',
  clothe: 'clothe',
};
export const hairRoutes = {
  Волосы: 'Волосы',
  Щетина: 'Щетина',
  Брови: 'Брови',
};
export const clotheRoutes = {
  Верх: 'Верх',
  Низ: 'Низ',
  Обувь: 'Обувь',
};
export const clotheMaleTypeConfig = {
  up1: {
    emitId: EItemType.standartMaleTop1,
    index: 0,
  },
  up2: {
    emitId: EItemType.standartMaleTop2,
    index: 1,
  },
  up3: {
    emitId: EItemType.standartMaleTop3,
    index: 2,
  },
  down1: {
    emitId: EItemType.standartMaleDown1,
    index: 0,
  },
  down2: {
    emitId: EItemType.standartMaleDown2,
    index: 1,
  },
  down3: {
    emitId: EItemType.standartMaleDown3,
    index: 2,
  },
  boot1: {
    emitId: EItemType.standartMaleBoot1,
    index: 0,
  },
  boot2: {
    emitId: EItemType.standartMaleBoot2,
    index: 1,
  },
  boot3: {
    emitId: EItemType.standartMaleBoot3,
    index: 2,
  },
};
export const clotheFemaleTypeConfig = {
  up1: {
    emitId: EItemType.standartFemaleTop1,
    index: 0,
  },
  up2: {
    emitId: EItemType.standartFemaleTop2,
    index: 1,
  },
  up3: {
    emitId: EItemType.standartFemaleTop3,
    index: 2,
  },
  down1: {
    emitId: EItemType.standartFemaleDown1,
    index: 0,
  },
  down2: {
    emitId: EItemType.standartFemaleDown2,
    index: 1,
  },
  down3: {
    emitId: EItemType.standartFemaleDown3,
    index: 2,
  },
  boot1: {
    emitId: EItemType.standartFemaleBoot1,
    index: 0,
  },
  boot2: {
    emitId: EItemType.standartFemaleBoot2,
    index: 1,
  },
  boot3: {
    emitId: EItemType.standartFemaleBoot3,
    index: 2,
  },
};
export const skinVariants = {
  [skinEmits.blemishes]: Array(26)
    .fill(null)
    .map((v, i) => `Вариант ${v + i}`)
    .splice(1),
  [skinEmits.ageing]: Array(17)
    .fill(null)
    .map((v, i) => `Вариант ${v + i}`)
    .splice(1),
  [skinEmits.sundamage]: Array(13)
    .fill(null)
    .map((v, i) => `Вариант ${v + i}`)
    .splice(1),
  [skinEmits.skinattach]: Array(20)
    .fill(null)
    .map((v, i) => `Вариант ${v + i}`)
    .splice(1),
};
const fatherList = {
  [0]: 'Benjamin',
  [1]: 'Daniel',
  [2]: 'Joshua',
  [3]: 'Noah',
  [4]: 'Andrew',
  [5]: 'Juan',
  [6]: 'Alex',
  [7]: 'Isaac',
  [8]: 'Evan',
  [9]: 'Ethan',
  [10]: 'Vincent',
  [11]: 'Angel',
  [12]: 'Diego',
  [13]: 'Adrian',
  [14]: 'Gabriel',
  [15]: 'Michael',
  [16]: 'Santiago',
  [17]: 'Kevin',
  [18]: 'Louis',
  [19]: 'Samuel',
  [20]: 'Anthony',
  [42]: 'Claude',
  [43]: 'Niko',
  [44]: 'John',
};
const motherList = {
  [21]: 'Hannah',
  [22]: 'Audrey',
  [23]: 'Jasmine',
  [24]: 'Giselle',
  [25]: 'Amelia',
  [26]: 'Isabella',
  [27]: 'Zoe',
  [28]: 'Ava',
  [29]: 'Camilla',
  [30]: 'Violet',
  [31]: 'Sophia',
  [32]: 'Evelyn',
  [33]: 'Nicole',
  [34]: 'Ashley',
  [35]: 'Grace',
  [36]: 'Brianna',
  [37]: 'Natalie',
  [38]: 'Olivia',
  [39]: 'Elizabeth',
  [40]: 'Charlotte',
  [41]: 'Emma',
  [45]: 'Misty',
};
export const TorsoDataMan = {
  0: [34, 97, 0],
  1: [19, 30, 41, 52, 63, 74, 85, 99, 138, 151, 171],
  2: [2, 21, 32, 43, 54, 65, 76, 87, 101, 140, 153, 173],
  3: [1, 20, 31, 42, 53, 64, 75, 86, 100, 139, 152, 172, 12, 27, 38, 49, 60, 71, 82, 93, 107, 146, 159, 179],
  4: [11, 26, 37, 48, 59, 70, 81, 92, 106, 145, 158, 178],
  5: [5, 23, 45, 56, 67, 78, 89, 103, 155, 175],
  6: [14, 28, 39, 50, 61, 72, 83, 94, 108, 147, 160, 180],
  7: [4, 16, 17, 18, 22, 33, 44, 55, 66, 77, 88, 98, 102, 110, 111, 141, 154, 165, 166, 174],
  8: [112, 114, 115, 116, 117, 118, 119, 120, 121, 129, 130, 131, 132, 133, 134, 135, 148, 150, 161, 163, 181, 183],
  9: [184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194],
  10: [6, 24, 35, 46, 57, 68, 79, 90, 104, 143, 156, 176],
  99: [15],
};
export const TorsoDataWomen = {
  0: [0, 88],
  1: [20, 33, 46, 59, 72, 85, 98, 114, 171, 187],
  2: [2, 21, 34, 47, 60, 73, 86, 99, 115, 172, 188],
  3: [22, 35, 48, 61, 74, 87, 100, 116, 173, 189],
  4: [3, 23, 36, 49, 62, 75, 101, 117, 174, 190],
  5: [4, 24, 37, 50, 63, 76, 89, 102, 118, 175, 191],
  6: [5, 25, 38, 51, 64, 77, 90, 103, 119, 176, 192],
  7: [6, 26, 39, 52, 65, 78, 91, 104, 120, 177, 193],
  8: [9, 28, 41, 54, 67, 80, 93, 106, 122, 179, 195],
  9: [32],
  99: [15],
};
// export const colorToId = {
//   // face
//   '#374C3E': 13,
//   '#707A98': 2,
//   '#4A657B': 4,
//   '#6D421E': 14,
//   '#452E1B': 5,
//   '#595758': 3,
//   '#959594': 8,
//   '#B811A7': 9,
//   '#E9E900': 10,
//   '#520FFF': 11,

//   // hair
//   '#333333': 3,
//   '#5F5F5F': 26,
//   '#838383': 27,
//   '#7D4720': 24,
//   '#5D3619': 17,
//   '#644128': 5,
//   '#875D3F': 7,
//   '#663C1D': 6,
//   '#734D3E': 8,
//   '#806448': 10,
//   '#978752': 12,
//   '#CCBD87': 11,
//   '#92803E': 15,
//   '#CCA757': 14,
//   '#B39D63': 16,
//   '#715B3D': 9,
//   '#4E2820': 2,
//   '#512D22': 54,
//   '#570909': 53,
//   '#7A3300': 4
// }
export const makeUpColorToId = {
  '#374C3E': 40,
  '#245E02': 41,
  '#707A98': 15,
  '#4A657B': 58,
  '#6D421E': 12,
  '#452E1B': 11,
  '#595758': 54,
  '#959594': 8,
  '#B811A7': 3,
  '#E9E900': 44,
  '#520FFF': 35,
};
