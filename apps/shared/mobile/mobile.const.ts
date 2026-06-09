export const MobileRoute = {
  lockscreen: 'lock-screen',
  home: 'home',
  call: 'call',
  bank: 'bank',
  messages: 'messages',
  navigator: 'navigator',
  taxi: 'taxi',
  gallery: 'gallery',
  work: 'work',
  settings: 'settings',
  auto: 'auto',
  'sim-card': 'sim-card',
  music: 'music',
  camera: 'camera',
};

export const MobileRouteNames = {
  [MobileRoute.call]: 'Звонки',
  [MobileRoute.bank]: 'Банк',
  [MobileRoute.messages]: 'Сообщения',
  // [MobileRoute.NAVIGATOR]: 'Навигатор',
  // [MobileRoute.TAXI]: 'Такси',
  // [MobileRoute.GALLERY]: 'Галлерея',
  [MobileRoute.work]: 'Работа',
  [MobileRoute.settings]: 'Настройки',
  [MobileRoute.auto]: 'Мой гараж',
  [MobileRoute['sim-card']]: 'VTC',
  // [MobileRoute.MUSIC]: 'VMusic',
  // [MobileRoute.CAMERA]: 'Камера',
};

// -- -- -- -- BANK

export const MobileBankRoute = {
  home: 'home',
  operations: 'operations',
  transfer: 'transfer',
  'result-transfer': 'result-transfer',
};

// -- -- -- -- WORK

export const TMobileWorkDays = {
  mo: 'пн',
  tu: 'вт',
  we: 'ср',
  th: 'чт',
  fa: 'пт',
  sa: 'сб',
  su: 'вс',
};

export const MobileWorkRoute = {
  hello: 'hello',
  calendar: 'calendar',
};

// -- -- -- -- AUTO

export const MobileAutoRoute = {
  main: 'main',
  'new-menu': 'new-menu',
};

export const AutoMobileCategories = {
  all: 'all',
};

export const AutoMobileCategoriesConfig = [
  {
    icon: 'images/icons/mobile/auto/all.svg',
    title: 'Все авто',
    value: AutoMobileCategories.all,
    description: 'В данном разделе приложения будет находится весь ваш транспорт',
  },
];

// -- -- -- -- MESSAGES

export const MobileMessagesRoute = {
  home: 'home',
  chat: 'chat',
  'new-message': 'new-message',
};

// -- -- -- -- CALL

export const MobileCallRoute = {
  keyboard: 'keyboard',
  latest: 'latest',
  contacts: 'contacts',
  'new-contact': 'new-contact',
  'phone-call': 'phone-call',
};

export const MobileCallAvatars = Array.from({ length: 6 }, (_, i) => i).map((i) => `images/mobile/avatars/mob_ava_${i}.png`);

// -- -- -- -- SETTINGS

export const MobileSettingsRoute = {
  main: 'main',
  screen: 'screen',
  sound: 'sound',
  wallpaper: 'wallpaper',
};

export const MobileWallpapers = Array.from({ length: 24 }, (_, i) => i).map((i) => ({
  image: `images/mobile/wallpapers/mob_back_${i}.png`,
  emitId: i,
}));

// -- -- -- -- SIMCARD

export const MobileSimcardRotue = {
  transaction: 'transaction',
};

// -- -- -- -- ROUTES

export const MobileTreeRoutes = {
  [MobileRoute.call]: {
    ...MobileCallRoute,
  },
  [MobileRoute.auto]: {
    ...MobileAutoRoute,
  },
  [MobileRoute.messages]: {
    ...MobileMessagesRoute,
  },
  [MobileRoute.bank]: {
    ...MobileBankRoute,
  },
  [MobileRoute.settings]: {
    ...MobileSettingsRoute,
  },
  [MobileRoute['sim-card']]: {
    ...MobileSimcardRotue,
  },
};

export const findParentKeyRecursive = (key, tree, parent = null) => {
  for (const i in tree) {
    if (i == key) {
      return parent;
    }
    if (typeof tree[i] === 'object' && tree[i] !== null) {
      const found = findParentKeyRecursive(key, tree[i], i);
      if (found !== null) return found;
    }
  }
  return null;
};

// -- -- -- -- SOUNDS

export const MobileRingtonesNames = {
  0: 'Стандартный',
  1: 'Леденец',
  2: 'Хаус',
  3: 'Джаз',
  4: 'Дабстеп',
  5: 'Спокойствие',
  6: 'Утро в горах',
  7: 'Рассвет',
  8: 'Комета',
  9: 'Детство',
};

export const MobileRingtones = Array.from({ length: 10 }, (_, i) => i).map((i) => ({
  emitId: `/client/ui/sounds/mobile/ringtones/${i}.mp3`,
  title: MobileRingtonesNames[i],
}));

export const MobileNotifies = Array.from({ length: 1 }, (_, i) => i).map((i) => ({
  emitId: `/client/ui/sounds/mobile/notifies/${i}.mp3`,
  title: `notifies|${i}`,
}));
