import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type TPaymentMethod } from '../../../shared/types';
import type { TAutoBasketItem, TAutoShopConfig } from '../../../shared/types/AutoShop';
import type { THint } from '../../../shared/types/Personal';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    autoShopConfig: TAutoShopConfig | null;
    testDrive: TAutoBasketItem | null;
    hint: THint | null;
    payment: { basket: TAutoBasketItem; type: TPaymentMethod } | null;
    close: null;
    chosenCar: string | null;
    chosenColor: string | null;
};

const initialState: TState = {
    autoShopConfig: null,
    testDrive: null,
    hint: null,
    payment: null,
    close: null,
    chosenCar: null,
    chosenColor: null,
};

const cefReducers = {
    /**
     * Ивент для установки конфига магазина
     * @param state хранилище состояний
     * @param action.payload конфиг магазина
     */
    setAutoShopConfig: (state: TState, action: PayloadAction<TState['autoShopConfig']>) => {
        state.autoShopConfig = action.payload;
    },

    /**
     * Ивент для отправки корзины на бек при сабмите платежа
     * @param state хранилище состояний
     * @param action.payload корзина с айтемами
     */
    sendPayment: (state: TState, action: PayloadAction<TState['payment']>) => {
        state.payment = action.payload;
    },

    /**
     * Ивент для отправки корзины на бек при сабмите платежа
     * @param state хранилище состояний
     * @param action.payload корзина с айтемами
     */
    sendToTestDrive: (state: TState, action: PayloadAction<TState['testDrive']>) => {
        state.testDrive = action.payload;
    },

    /**
     * Ивент для отправки выбранной машины на бек для отображения
     * @param state хранилище состояний
     * @param action.payload айди машины
     */
    sendChosenCar: (state: TState, action: PayloadAction<TState['chosenCar']>) => {
        state.chosenCar = action.payload;
    },

    /**
     * Ивент для выбранного цвета на бек для отображения
     * @param state хранилище состояний
     * @param action.payload цвет машины в хекс строке
     */
    sendChosenColor: (state: TState, action: PayloadAction<TState['chosenColor']>) => {
        state.chosenColor = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['autoShopConfig', 'hint', 'close']);

const AutoShopSlice = createSlice({
    name: 'AutoShop',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default AutoShopSlice;

type AutoShopActions = Omit<typeof AutoShopSlice.actions, keyof typeof localReducers>;
type AutoShopAction = ActionsToMap<AutoShopActions>;
type AutoShopSelectors = typeof AutoShopSlice.selectors;
type AutoShopSelector = SelectorsToMap<AutoShopSelectors, (typeof AutoShopSlice)['name']>;

export type { AutoShopAction, AutoShopSelector };
