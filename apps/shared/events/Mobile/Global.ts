import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TDispatchArgs } from '../../../shared/types/Inventory';
import type { AppsTypes, TMobileBox, TNotify, TWeather } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { MobileRoute, MobileRouteNames } from '../../../shared/utils/configs/mobile';
import { getSelectors, omit, pick } from '../../../shared/utils/functions/utils';

const apps: TMobileBox[] = Array.from({ length: 16 }, (_, index) => ({
    id: index + 1,
    position: index,
    elem:
        (Object.keys(
            omit(
                MobileRouteNames,
                MobileRoute.CALL,
                MobileRoute.MESSAGES,
                MobileRoute.SETTINGS,
                MobileRoute.CAMERA,
                MobileRoute.MUSIC,
                MobileRoute.GALLERY,
                MobileRoute.TAXI,
                MobileRoute.NAVIGATOR,
            ),
        )[index] as keyof typeof MobileRouteNames) ?? null,
}));

const fast: TMobileBox[] = Array.from({ length: 4 }, (_, index) => ({
    id: 16 + index + 1,
    position: index,
    elem:
        (Object.keys(
            pick(
                MobileRouteNames,
                MobileRoute.CALL,
                MobileRoute.MESSAGES,
                MobileRoute.SETTINGS,
                // MobileRoute.CAMERA,
            ),
        )[index] as keyof typeof MobileRouteNames) ?? null,
}));

export type TState = {
    weather: TWeather | null;
    time: string;
    date: string;
    haveSim: boolean;
    number: string | null;
    notifyList: TNotify[];
    deleteNotify: TNotify['emitId'];
    openNotify: TNotify['emitId'];
    deleteAllNotifies: boolean;
    visibleNotifies: boolean;
    appsList: TMobileBox[];
    fastAppList: TMobileBox[];
    newAppsArgs: TDispatchArgs<AppsTypes> | null;
    newNotify: TNotify | null;
    visibleNotifyNotSim: boolean;
    returnBack: boolean;
    goToHomeScreen: boolean;
    playRingtone: boolean;
    playNotify: boolean;
    ringtoneId: string;
    notifySoundId: string;
};

const initialState: TState = {
    weather: null,
    number: null,
    time: '',
    date: '',
    haveSim: true,
    newNotify: null,
    notifyList: [],
    deleteNotify: '',
    openNotify: '',
    deleteAllNotifies: false,
    visibleNotifies: false,
    appsList: apps,
    fastAppList: fast,
    newAppsArgs: null,
    visibleNotifyNotSim: false,
    returnBack: false,
    goToHomeScreen: false,
    playRingtone: false,
    playNotify: false,
    notifySoundId: '0',
    ringtoneId: '0',
};

const selectors = getSelectors(initialState, [
    'weather', // погода
    'time', // время
    'date', // дата
    'number', // номер телефона
    'haveSim', // флаг наличия симки
    'notifyList', // список уведомлений
    'appsList', // список приложений
    'fastAppList', // список быстрых приложений
    'newNotify', // новое уведомление
    'playRingtone',
    'playNotify', // проиграть звук уведомлений
    'notifySoundId',
    'ringtoneId',
]);

const cefReducers = {
    /**
     * Удаление любой нотифайки: как из списка так и всплывающую
     * @param state хранилище состояний
     * @param action.payload id нотифайки
     */

    deleteNotify: (state: TState, action: PayloadAction<TState['deleteNotify']>) => {
        state.deleteNotify = action.payload;
    },

    /**
     * Удаление всех нотифаек
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */

    deleteAllNotifies: (state: TState, action: PayloadAction<TState['deleteAllNotifies']>) => {
        state.deleteAllNotifies = action.payload;
    },

    /**
     * Ивент на открывание нотифайки(приложения и тд)
     * @param state хранилище состояний
     * @param action.payload id нотифайки
     */

    openNotify: (state: TState, action: PayloadAction<TState['openNotify']>) => {
        state.openNotify = action.payload;
    },

    /**
     * Ивент для dnd приложений
     * @param state хранилище состояний
     * @param action.payload args event dnd
     */

    changeApps: (state: TState, action: PayloadAction<TState['newAppsArgs']>) => {
        state.newAppsArgs = action.payload;
    },

    /**
     * Ивент для возвращения назад по навигации в контексте бэкенда
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */

    returnBack: (state: TState, action: PayloadAction<TState['returnBack']>) => {
        state.returnBack = action.payload;
    },

    /**
     * Ивент для возвращения на моб экран по навигации в контексте бэкенда
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */
    sendGoToHomeScreen: (state: TState, action: PayloadAction<TState['returnBack']>) => {
        state.returnBack = action.payload;
    },
};

const localReducers = {
    changeVisibleNotifies: (state: TState, action: PayloadAction<TState['visibleNotifies']>) => {
        state.visibleNotifies = action.payload;
    },

    changeVisibleNotifyNotSim: (
        state: TState,
        action: PayloadAction<TState['visibleNotifyNotSim']>,
    ) => {
        state.visibleNotifyNotSim = action.payload;
    },
};

export const getLastNotifyIcons = (notifyList: TNotify[]) => {
    if (!notifyList || !notifyList?.length) return [];

    const routes = notifyList;
    const uniqueRoutes = [...new Set(routes.map((route) => route.route))];

    return uniqueRoutes.slice(0, 3);
};

const GlobalSlice = createSlice({
    name: 'MobileGlobal',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default GlobalSlice;

type GlobalActions = Omit<typeof GlobalSlice.actions, keyof typeof localReducers>;
type MobileGlobalAction = ActionsToMap<GlobalActions>;
type GlobalSelectors = typeof GlobalSlice.selectors;
type MobileGlobalSelector = SelectorsToMap<GlobalSelectors, (typeof GlobalSlice)['name']>;

export type { MobileGlobalAction, MobileGlobalSelector };
