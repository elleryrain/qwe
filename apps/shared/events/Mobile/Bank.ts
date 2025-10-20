import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TBankOperationsSchema } from '../../../shared/types/Mobile';
import { type TBankBill, type TContact, type TResult } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    haveBankFlag: boolean;
    allOperationsNum: number;
    billList: TBankBill[];
    resSum: TResult | null;
    fee: number;
    bankContacts: Omit<Required<TContact>, 'image'>[];
    activeContactId: TContact['emitId'] | null;
    contactInput: string;
    inputData: {
        contact: string;
        money: string;
        fee: number;
    } | null;
    errorsForInputs: {
        contact: boolean;
        money: boolean;
    };
    operationsList: TBankOperationsSchema[];
    sendInputDataRes: boolean | null;
};

const initialState: TState = {
    haveBankFlag: true,
    allOperationsNum: 50000,
    billList: [] as TBankBill[],
    resSum: {
        sum: 700,
        fee: 0,
    },
    fee: 0,
    bankContacts: [],
    activeContactId: null,
    contactInput: '',
    inputData: null,
    errorsForInputs: {
        contact: false,
        money: false,
    },
    operationsList: [],
    sendInputDataRes: null,
};

const selectors = getSelectors(initialState, [
    'haveBankFlag',
    'allOperationsNum',
    'billList',
    'resSum',
    'fee',
    'bankContacts',
    'contactInput',
    'errorsForInputs',
    'operationsList',
    'sendInputDataRes',
]);

const cefReducers = {
    changeContactId: (state: TState, action: PayloadAction<TState['activeContactId']>) => {
        state.activeContactId = action.payload;
    },

    sendInputData: (state: TState, action: PayloadAction<TState['inputData']>) => {
        state.inputData = action.payload;
    },
};

const localReducers = {
    changeBankContact: (state: TState, action: PayloadAction<TState['activeContactId']>) => {
        state.activeContactId = action.payload;
    },
    resetTransferResult: (state: TState, action: PayloadAction<TState['sendInputDataRes']>) => {
        state.sendInputDataRes = action.payload;
    },
};

const BankSlice = createSlice({
    name: 'MobileBank',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default BankSlice;

type BankActions = Omit<typeof BankSlice.actions, keyof typeof localReducers>;
type MobileBankAction = ActionsToMap<BankActions>;
type BankSelectors = typeof BankSlice.selectors;
type MobileBankSelector = SelectorsToMap<BankSelectors, (typeof BankSlice)['name']>;

export type { MobileBankAction, MobileBankSelector };
