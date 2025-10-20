import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TMobileSimCardTariff, TMobileSimCardTransaction } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    tariff: TMobileSimCardTariff | null;
    balance: number;
    transaction: TMobileSimCardTransaction | null;
    paymentAmount: number;
};

const initialState: TState = {
    tariff: null,
    balance: 0,
    transaction: null,
    paymentAmount: 1000,
};

const localReducers = {
    resetTransaction: (state: TState) => {
        state.transaction = null;
    },
};

const cefReducers = {
    /**
     * Ивент для пополнения баланса, отправляет номер счета и сумму для списания, если произошла ошибка получает поле error, если оплата прошла, возвращается с полем комиссии
     * @param state хранилище состояний
     * @param action.payload номер счета и сумма списания
     */
    refillBalance: (state: TState, action: PayloadAction<TState['transaction']>) => {
        state.transaction = action.payload;
    },
};

const selectors = getSelectors(initialState, ['tariff', 'balance', 'paymentAmount', 'transaction']);

const SimCardSlice = createSlice({
    name: 'MobileSimCard',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default SimCardSlice;

type SimCardActions = Omit<typeof SimCardSlice.actions, keyof typeof localReducers>;
type MobileSimCardAction = ActionsToMap<SimCardActions>;
type SimCardSelectors = typeof SimCardSlice.selectors;
type MobileSimCardSelector = SelectorsToMap<SimCardSelectors, (typeof SimCardSlice)['name']>;

export type { MobileSimCardAction, MobileSimCardSelector };
