import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    IBankCardInfo,
    IBillActionPayload,
    IFines,
    TCashActionType,
} from '../../../shared/types/Organizations';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    isBankOpened: boolean;
    fullName: string;
    selectedCard: IBankCardInfo['aboutCardBank'] | null;
    cashActionType: TCashActionType;
    cardInfo: IBankCardInfo[];
    fineEmitId: IBankCardInfo['emitId'] | null;
    cashAction: IBillActionPayload | null;
    commission: number;
    fines: IFines[];
    isNewCard: true | null;
};

const initialState: TState = {
    isBankOpened: true,
    fullName: '',
    selectedCard: null,
    cashActionType: 'fill',
    fineEmitId: null,
    commission: 0,
    cashAction: null,
    cardInfo: [],
    fines: [
        { amountOfTheFine: 100, emitId: 2, violation: 'zxczx', discount: 10 },
        { amountOfTheFine: 100, emitId: 0, violation: 'zxczx', discount: 10 },
        { amountOfTheFine: 100, emitId: 1, violation: 'zxczx', discount: 10 },
    ],
    isNewCard: null,
};

const localReducers = {
    setCashActionType: (state: TState, action: PayloadAction<TState['cashActionType']>) => {
        state.cashActionType = action.payload;
    },
};

const cefReducers = {
    /**
     * Отправка создания новой карты
     * @param state хранилище состояний
     * @param action.payload тру
     */

    openNewCard: (state: TState, action: PayloadAction<TState['isNewCard']>) => {
        state.isNewCard = action.payload;
    },

    /**
     * Отправка суммы снятие / суммы пополнения
     * @param state хранилище состояний
     * @param action.payload действие(снятие/пополнения), сумма
     */

    billAction: (state: TState, action: PayloadAction<IBillActionPayload>) => {
        state.cashAction = state.cashAction = {
            cashActionType: action.payload.cashActionType,
            amount: action.payload.amount,
        };
    },

    /**
     * Оплата штрафа
     * @param state хранилище состояний
     * @param action.payload отправка emitId штрафа
     */

    payFine: (state: TState, action: PayloadAction<number>) => {
        state.fineEmitId = action.payload;
    },

    /**
     * Открыт ли счет в банке у человека
     * @param state хранилище состояний
     * @param action.payload boolean, сообщающий открыт ли счет в банке
     */

    setIsBankOpened: (state: TState, action: PayloadAction<boolean>) => {
        state.isBankOpened = action.payload;
    },
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const BankSlice = createSlice({
    name: 'Bank',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default BankSlice;

type BankActions = typeof BankSlice.actions;
type BankAction = ActionsToMap<BankActions>;
type BankSelectors = typeof BankSlice.selectors;
type BankSelector = SelectorsToMap<BankSelectors, (typeof BankSlice)['name']>;

export type { BankAction, BankSelector };
