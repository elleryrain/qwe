import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TBusinessData, TBusinessItem, TTransaction } from '../../../shared/types/Business';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    businessData: TBusinessData | null;
    transactions: TTransaction[];
    previewBusinessItems: TBusinessItem[];
    isProfitWithdraw: boolean | null;
    taxPayment: boolean | null;
    taxPrice: number;
    closeBusinessMenu: boolean;
    orderMaterial: { amount: number; orderPrice: number } | null;
    fulfilBalance: { amount: number; paymentType: 'cash' | 'card' } | null;
    newPrice: {
        emitId: string;
        newPrice: number;
    } | null;
};

const initialState: TState = {
    businessData: null,
    transactions: [],
    previewBusinessItems: [],
    isProfitWithdraw: null,
    taxPayment: null,
    taxPrice: 0,
    closeBusinessMenu: false,
    orderMaterial: null,
    newPrice: null,
    fulfilBalance: null,
};

const cefReducers = {
    /**
     * Ивент для вывода средств из кассы
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */
    withdrawProfit: (state: TState, action: PayloadAction<TState['isProfitWithdraw']>) => {
        state.isProfitWithdraw = action.payload;
    },

    /**
     * Ивент для оплаты налогов
     * @param state хранилище состояний
     * @param action.payload число дней на оплату
     */
    payTax: (state: TState, action: PayloadAction<TState['taxPayment']>) => {
        state.taxPayment = action.payload;
    },

    /**
     * Ивент для покупки материалов
     * @param state хранилище состояний
     * @param action.payload число материалов
     */
    sendMaterialOrder: (state: TState, action: PayloadAction<TState['orderMaterial']>) => {
        state.orderMaterial = action.payload;
    },

    /**
     * Ивент для пополнения баланса бизнеса
     * @param state хранилище состояний
     * @param action.payload объект с количеством денег и типом оплаты
     */
    sendFulfilBalance: (state: TState, action: PayloadAction<TState['fulfilBalance']>) => {
        state.fulfilBalance = action.payload;
    },

    /**
     * Ивент для изменения цены продукта
     * @param state хранилище состояний
     * @param action.payload айди продукта и новая цена
     */
    sendNewProductPrice: (state: TState, action: PayloadAction<TState['newPrice']>) => {
        state.newPrice = action.payload;
    },

    /**
     * Ивент для закрытия меню управления бизнесом
     * @param state хранилище состояний
     * @param action.payload булеан флаг со значением тру если нужно закрыть
     */
    closeBusiness: (state: TState, action: PayloadAction<TState['closeBusinessMenu']>) => {
        state.closeBusinessMenu = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'businessData',
    'transactions',
    'previewBusinessItems',
]);

const BusinessSlice = createSlice({
    name: 'Business',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default BusinessSlice;

type BusinessActions = Omit<typeof BusinessSlice.actions, keyof typeof localReducers>;
type BusinessAction = ActionsToMap<BusinessActions>;
type BusinessSelectors = typeof BusinessSlice.selectors;
type BusinessSelector = SelectorsToMap<BusinessSelectors, (typeof BusinessSlice)['name']>;

export type { BusinessAction, BusinessSelector };
