import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TMobileSettingSound, TMobileSettingsWallpaper } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    version: {
        image: string;
        title: string;
        number: string;
    } | null;
    doNotDisturb: boolean;
    brightness: number;
    enableHomeScreenWeather: boolean;
    // enableHomeScreenMusic: boolean;
    ringtoneVolume: number;
    chosenRingtoneId: string;
    soundList: TMobileSettingSound[];
    chosenWallpaperId: string;
    chosenWallpaper: string;
    wallpaperList: TMobileSettingsWallpaper[];
    isSoundMuted: boolean;
};

const initialState: TState = {
    version: null,
    doNotDisturb: false,
    brightness: 100,
    enableHomeScreenWeather: true,
    // enableHomeScreenMusic: false,
    ringtoneVolume: 100,
    chosenRingtoneId: '',
    soundList: [],
    chosenWallpaperId: '',
    chosenWallpaper: '',
    wallpaperList: [],
    isSoundMuted: false,
};

const cefReducers = {
    /**
     * Ивент для установки громкости рингтона, отправляет на сервер число от 1 до 100
     * @param state хранилище состояний
     * @param action.payload уровень громкости
     */
    setRingtoneVolume: (state: TState, action: PayloadAction<TState['ringtoneVolume']>) => {
        state.ringtoneVolume = action.payload;
    },

    setBrightness: (state: TState, action: PayloadAction<TState['brightness']>) => {
        state.brightness = action.payload;
    },

    /**
     * Ивент для установки режима не беспокоить, отправляет булев флаг для переключения режима
     * @param state хранилище состояний
     * @param action.payload булев флаг
     */
    setDoNotDisturb: (state: TState, action: PayloadAction<TState['doNotDisturb']>) => {
        state.doNotDisturb = action.payload;
    },

    /**
     * Ивент для установки выбранного рингтона, отправляет айди нового рингтона
     * @param state хранилище состояний
     * @param action.payload айди рингтона
     */
    setRingtone: (state: TState, action: PayloadAction<TState['soundList'][number]['emitId']>) => {
        state.chosenRingtoneId = action.payload;
    },

    /**
     * Ивент для установки новых обоев, отправляет айди картинки, которую нужно установить в качестве обоев
     * @param state хранилище состояний
     * @param action.payload айди картинки
     */
    setWallpaper: (
        state: TState,
        action: PayloadAction<TState['wallpaperList'][number]['emitId']>,
    ) => {
        state.chosenWallpaperId = action.payload;
    },

    /**
     * Ивент для погоды на домашнем экране
     * @param state хранилище состояний
     * @param action.payload булево значение
     */
    setEnableHomeScreenWeather: (
        state: TState,
        action: PayloadAction<TState['enableHomeScreenWeather']>,
    ) => {
        state.enableHomeScreenWeather = action.payload;
    },
    /**
     *
     * @param state хранилеще состояния
     * @param action булевое значения. 0 - звук не заглушен, 1 - звук заглушен
     */
    setIsSoundMuted: (state: TState, action: PayloadAction<TState['isSoundMuted']>) => {
        state.isSoundMuted = action.payload;
    },
    // setEnableHomeScreenMusic: (
    //     state: TState,
    //     action: PayloadAction<TState['enableHomeScreenMusic']>,
    // ) => {
    //     state.enableHomeScreenMusic = action.payload;
    // },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'brightness',
    'ringtoneVolume',
    'chosenRingtoneId',
    'chosenWallpaperId',
    'chosenWallpaper',
    'doNotDisturb',
    // 'enableHomeScreenMusic',
    'enableHomeScreenWeather',
    'soundList',
    'version',
    'wallpaperList',
    'isSoundMuted',
]);

const SettingsSlice = createSlice({
    name: 'MobileSettings',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default SettingsSlice;

type SettingsActions = Omit<typeof SettingsSlice.actions, keyof typeof localReducers>;
type MobileSettingsAction = ActionsToMap<SettingsActions>;
type SettingsSelectors = typeof SettingsSlice.selectors;
type MobileSettingsSelector = SelectorsToMap<SettingsSelectors, (typeof SettingsSlice)['name']>;

export type { MobileSettingsAction, MobileSettingsSelector };
