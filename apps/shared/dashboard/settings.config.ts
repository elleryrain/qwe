import { AllSettings } from '@shared/settings/settings.config';
import { ESecureTypes, ESettingType } from './settings.const';

export const settingsRoutes = Object.freeze({});

export const settingsTitles = Object.freeze({});

export const settingsIcons = Object.freeze({});

export const settingsElements = Object.freeze({});

export const settingsTitleToIds = Object.freeze({
  [AllSettings.WalkStyle]: 'Стиль походки',
  [AllSettings.IsVoiceBlock]: 'Блокировка Voice',
  [AllSettings.IsHud]: 'Худ',
  [AllSettings.IsChat]: 'Чат',
  [AllSettings.IsIdOverHead]: 'ID над игроками',
  [AllSettings.IsHudHotKey]: 'Отображение горячих клавишь',
  [AllSettings.IsMapVis]: 'Карта',

  [AllSettings.ChatStyle]: 'Стиль чата',
  [AllSettings.ChatFontFamily]: 'Шрифт',
  [AllSettings.ChatFontWeight]: 'Начертание шрифта',
  [AllSettings.ChatStroke]: 'Обводка чата',
  [AllSettings.ChatTime]: 'Отображение времени',
  [AllSettings.ChatInvisible]: 'Прозрачный чат',
  [AllSettings.isChatVip]: 'Показывать VIP чат',
  [AllSettings.ChatFontSize]: 'Размер текста в чате',
  [AllSettings.ChatMessageGap]: 'Отступ между сообщениями',
  [AllSettings.ChatLineSpacing]: 'Межстрочный интервал',

  [AllSettings.SoundLoud]: 'Громкость звуков',
  [AllSettings.VoidLoud]: 'Громкость войс чата игроков',
  [AllSettings.RadioLoudInVech]: 'Громкость радио в авто',
  [AllSettings.RadioLoud]: 'Громкость рации',
  [AllSettings.NotifyLoud]: 'Громкость уведомлений в репортах',
  [AllSettings.VoisDelayOff]: 'Задержка отключения Voice',

  [AllSettings.ChatPunishment]: 'Наказания в чат',
  [AllSettings.ModelLoad]: 'Прогрузка моделей',
  [AllSettings.HitMarker]: 'Хитмаркер',
  [AllSettings.UltraWideScreen]: 'Ультра широкий режим',
  [AllSettings.LoadDistancePlayer]: 'Дистанция прогрузки огроков',
  [AllSettings.LoadDistanceVehicle]: 'Дистанция прогрузки авто',
  [AllSettings.LoadDistanceObjects]: 'Дистанция прогрузки объектов',
});

export interface IGameChatConfig {
  title: string;
  type: keyof typeof ESettingType;
  labels: string[];
  values: (string | number)[];
  emitId: string;
}

export const settingsConfig = {
  routes: Object.keys(settingsRoutes),
  titles: settingsTitles,
  icons: settingsIcons,
  elements: {
    main: [
      {
        title: 'Стиль походки',
        type: ESettingType.switcher,
        labels: ['Стандартная', 'Майкл Джексана'],
        value: 0,
        values: ['Default', 'MJ'],
        emitId: AllSettings.WalkStyle,
      },
      {
        title: 'Блокировка Voice',
        type: ESettingType.switcher,
        labels: ['Стандартная', 'Майкл Джексана'],
        value: 0,
        values: ['Default', 'MJ'],
        emitId: AllSettings.IsVoiceBlock,
      },
      {
        title: 'Худ',
        type: ESettingType.checkbox,
        labels: null,
        value: true,
        emitId: AllSettings.IsHud,
      },
      {
        title: 'Чат',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.IsChat,
      },
      {
        title: 'ID над игроками',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.IsIdOverHead,
      },
      {
        title: 'Отображение горячих клавишь',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.IsHudHotKey,
      },
      {
        title: 'Карта',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.IsMapVis,
      },
    ],
    gameChat: [
      {
        title: 'Стиль',
        type: ESettingType.switcher,
        labels: ['Обычный', 'Курсив'],
        values: ['Default', 'MJ'],
        emitId: AllSettings.ChatStyle,
      },
      {
        title: 'Шрифт',
        type: ESettingType.switcher,
        labels: ['Стандартная', 'Майкл Джексана'],
        values: ['Default', 'MJ'],
        emitId: AllSettings.ChatFontFamily,
      },
      {
        title: 'Начертание шрифта',
        type: ESettingType.switcher,
        labels: ['Стандартная', 'Майкл Джексана'],
        values: ['Default', 'MJ'],
        emitId: AllSettings.ChatFontWeight,
      },
      {
        title: 'Размер текста в чате',
        type: ESettingType.switcher,
        values: [8, 10, 12, 14, 16, 18, 20, 24, 26, 28],
        labels: ['8px', '10px', '12px', '14px', '16px', '18px', '20px', '24px', '26px', '28px'],
        emitId: AllSettings.ChatFontSize,
      },
      {
        title: 'Отступ между сообщениями',
        type: ESettingType.switcher,
        values: [6, 8, 10, 12, 14],
        labels: ['6px', '8px', '10px', '12px', '14px'],
        emitId: AllSettings.ChatMessageGap,
      },
      {
        title: 'Межстрочный интервал',
        type: ESettingType.switcher,
        values: [8, 10, 12, 14, 16, 18, 20, 24, 28],
        labels: ['8px', '10px', '12px', '14px', '16px', '18px', '20px', '24px', '28px'],
        emitId: AllSettings.ChatLineSpacing,
      },
      {
        title: 'Обводка в чате',
        type: ESettingType.checkbox,
        emitId: AllSettings.ChatStroke,
      },
      {
        title: 'Отображение чата в боксах',
        type: ESettingType.checkbox,
        emitId: AllSettings.ChatBoxed,
      },
      {
        title: 'Отображение времени',
        type: ESettingType.checkbox,
        emitId: AllSettings.ChatTime,
      },
      {
        title: 'Прозрачный чат',
        type: ESettingType.checkbox,
        emitId: AllSettings.ChatInvisible,
      },
    ] as IGameChatConfig[],
    sounds: [
      {
        title: 'Громкость звуков',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.SoundLoud,
      },
      {
        title: 'Громкость войс чата игроков',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.VoidLoud,
      },
      {
        title: 'Громкость радио в авто',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.RadioLoudInVech,
      },
      {
        title: 'Громкость рации',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.RadioLoud,
      },
      {
        title: 'Громкость уведомлений в репортах',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.NotifyLoud,
      },
      {
        title: 'Задержка отключения Voice',
        type: ESettingType.switcher,
        labels: ['Стандартная', 'Майкл Джексана'],
        value: 0,
        values: ['Default', 'MJ'],
        emitId: AllSettings.VoisDelayOff,
      },
    ],
    additional: [
      {
        title: 'Наказания в чат',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.ChatPunishment,
      },
      {
        title: 'Прогрузка моделей',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.ModelLoad,
      },
      {
        title: 'Хитмаркер',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.HitMarker,
      },
      {
        title: 'Ультра широкий режим',
        type: ESettingType.checkbox,
        value: true,
        emitId: AllSettings.UltraWideScreen,
      },
      {
        title: 'Дистанция прогрузки огроков',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.LoadDistancePlayer,
      },
      {
        title: 'Дистанция прогрузки авто',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.LoadDistanceVehicle,
      },
      {
        title: 'Дистанция прогрузки объектов',
        type: ESettingType.slider,
        value: 50,
        emitId: AllSettings.LoadDistanceObjects,
      },
    ],
  },
};

export const secureConfig = Object.freeze([
  {
    title: 'Email',
    type: ESecureTypes.hiddenField,
    value: '',
    emitId: 'email',
  },
  {
    title: 'Пароль',
    type: ESecureTypes.hiddenField,
    value: '',
    emitId: 'password',
  },
]);

export const keyboardConfig = [];
