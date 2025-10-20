import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TPaymentMethod } from '../../../shared/types';
import type { TMarketConfig, TMarketItem } from '../../../shared/types/Market';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    marketConfig: TMarketConfig | null;
    chosenCategory: string | null | undefined;
    sortedItems: TMarketItem[];
    payment: {
        emitId: TState['sortedItems'][number]['emitId'];
        type: TPaymentMethod;
    } | null;
};

const initialState: TState = {
    marketConfig: null,
    chosenCategory: null,
    sortedItems: [],
    payment: null,
};

const cefReducers = {
    /**
     * Ивент для покупки предмета
     * @param state хранилище состояний
     * @param action.payload эмит айди предмета
     */
    buyItem: (state: TState, action: PayloadAction<NonNullable<TState['payment']>>) => {
        state.payment = action.payload;
    },

    /**
     * Ивент для переключения категории
     * @param state хранилище состояний
     * @param action.payload название категории
     */
    chooseCategory: (state: TState, action: PayloadAction<TState['chosenCategory']>) => {
        state.chosenCategory = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['sortedItems', 'chosenCategory', 'marketConfig']);

const MarketSlice = createSlice({
    name: 'Market',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default MarketSlice;

type MarketActions = Omit<typeof MarketSlice.actions, keyof typeof localReducers>;
type MarketAction = ActionsToMap<MarketActions>;
type MarketSelectors = typeof MarketSlice.selectors;
type MarketSelector = SelectorsToMap<MarketSelectors, (typeof MarketSlice)['name']>;

export type { MarketAction, MarketSelector };
