import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type TPaymentMethod } from '../../../shared/types';
import type { THint } from '../../../shared/types/Personal';
import type { TBasketItem, TShopConfig } from '../../../shared/types/Shop';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    shopConfig: TShopConfig | null;
    basket: TBasketItem[];
    hint: THint | null;
    payment: { basket: TState['basket']; type: TPaymentMethod } | null;
    close: null;
    chosenItem: { emitId: string; color?: string } | null;
    addBasket: TBasketItem | null;
    removeBasket: TBasketItem['item']['emitId'] | null;
    chosenColor: string | null;
    newSwitcherValue: string | null;
    goToBasket: true | null;
    isBasketButtonVisible: boolean | null;
};

const initialState: TState = {
    shopConfig: null,
    basket: [],
    hint: null,
    payment: null,
    close: null,
    chosenItem: null,
    addBasket: null,
    removeBasket: null,
    chosenColor: null,
    newSwitcherValue: null,
    goToBasket: null,
    isBasketButtonVisible: null,
};

const cefReducers = {
    /**
     * Ивент для установки конфига магазина
     * @param state хранилище состояний
     * @param action.payload конфиг магазина
     */
    setShopConfig: (state: TState, action: PayloadAction<TState['shopConfig']>) => {
        state.shopConfig = action.payload;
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
     * Ивент для отправки выбранного предмета
     * @param state хранилище состояний
     * @param action.payload айди и цвет(опционально) предмета
     */
    sendChosenItem: (state: TState, action: PayloadAction<TState['chosenItem']>) => {
        state.chosenItem = action.payload;
    },

    /**
     * Ивент для отправки предмета для корзины на бек
     * @param state хранилище состояний
     * @param action.payload айди предмета
     */
    addBasket: (state: TState, action: PayloadAction<TBasketItem>) => {
        state.addBasket = action.payload;
    },

    /**
     * Ивент для удаления из корзины на беке
     * @param state хранилище состояний
     * @param action.payload айди предмета
     */
    removeBasket: (state: TState, action: PayloadAction<TBasketItem['item']['emitId']>) => {
        state.removeBasket = action.payload;
    },

    sendColor: (state: TState, action: PayloadAction<string>) => {
        state.chosenColor = action.payload;
    },

    sendNewSwitcherValue: (state: TState, action: PayloadAction<string>) => {
        state.newSwitcherValue = action.payload;
    },

    sendUserToBasket: (state: TState, action: PayloadAction<true>) => {
        state.goToBasket = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'shopConfig',
    'basket',
    'hint',
    'close',
    'isBasketButtonVisible',
]);

const ShopSlice = createSlice({
    name: 'Shop',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default ShopSlice;

type ShopActions = Omit<typeof ShopSlice.actions, keyof typeof localReducers>;
type ShopAction = ActionsToMap<ShopActions>;
type ShopSelectors = typeof ShopSlice.selectors;
type ShopSelector = SelectorsToMap<ShopSelectors, (typeof ShopSlice)['name']>;

export type { ShopAction, ShopSelector };
