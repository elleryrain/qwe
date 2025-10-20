import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    TGasStationColorSchema,
    TGasStationItem,
    TGasStationMenuItem,
} from '../../types/Organizations';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    colorSchema: TGasStationColorSchema | null;
    products: TGasStationItem[] | null;
    dispensers: TGasStationItem[] | null;
    fuels: TGasStationMenuItem[] | null;
    carGas: number | null;
    carAvailableGas: number | null;
    isPaymentComplete: boolean | null;
    paymentSum: number;
    isFilled: boolean | null;
    fillingStatusStart: number | null;
    fillingStatusResult: number | null;
    fillingTimeout: number | null;
    toggleEmitIt: string | null;
    gasAmount: number;
    submittedGasAmount: number;
    chosenPayment: 'cash' | 'bank' | null;
    isPaymentSubmitted: boolean;
};

const initialState: TState = {
    colorSchema: null,
    products: [],
    dispensers: [],
    fuels: [],
    carGas: 0,
    carAvailableGas: 0,
    isPaymentComplete: null,
    paymentSum: 0,
    isFilled: null,
    fillingStatusStart: null,
    fillingStatusResult: null,
    fillingTimeout: null,
    toggleEmitIt: null,
    gasAmount: 0,
    submittedGasAmount: 0,
    chosenPayment: null,
    isPaymentSubmitted: false,
};

const cefReducers = {
    /**
     * Ивент для установки бренда заправки по цветовой схеме(см описание схемы, чтобы понять какие цвета что красят)
     * @param state хранилище состояний
     * @param action.payload схема цветов
     */
    setColorScheme: (state: TState, action: PayloadAction<TState['colorSchema']>) => {
        state.colorSchema = action.payload;
    },

    /**
     * Ивент для тугла выбранного товара/колонки/топлива, отправляет айди айтема, у которого нужно изменить поле isChosen
     * @param state хранилище состояний
     * @param action.payload айди
     */
    toggleIsChosen: (state: TState, action: PayloadAction<TState['toggleEmitIt']>) => {
        state.toggleEmitIt = action.payload;
    },

    /**
     * Ивент для отправки количества топлива
     * @param state хранилище состояний
     * @param action.payload количество топливо, которое пользователь собирается долить в машину
     */
    setSubmittedGasAmount: (state: TState, action: PayloadAction<TState['submittedGasAmount']>) => {
        state.submittedGasAmount = action.payload;
    },

    /**
     * Ивент для отправки флага о том, что денег хватает и платеж отправлен
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */
    isPaymentSubmitted: (state: TState, action: PayloadAction<TState['isPaymentSubmitted']>) => {
        state.isPaymentSubmitted = action.payload;
    },
};

const localReducers = {
    setLocalGasAmount: (state: TState, action: PayloadAction<TState['gasAmount']>) => {
        state.gasAmount = action.payload;
    },
    setPaymentType: (
        state: TState,
        action: PayloadAction<NonNullable<TState['chosenPayment']>>,
    ) => {
        state.chosenPayment = action.payload;
    },
};

const selectors = getSelectors(initialState, [
    'fillingStatusStart',
    'fillingStatusResult',
    'fillingTimeout',
    'paymentSum',
    'chosenPayment',
    'colorSchema',
    'products',
    'dispensers',
    'fuels',
    'carGas',
    'carAvailableGas',
    'gasAmount',
]);

const GasStationSlice = createSlice({
    name: 'GasStation',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default GasStationSlice;

type GasStationActions = Omit<typeof GasStationSlice.actions, keyof typeof localReducers>;
type GasStationAction = ActionsToMap<GasStationActions>;
type GasStationSelectors = typeof GasStationSlice.selectors;
type GasStationSelector = SelectorsToMap<GasStationSelectors, (typeof GasStationSlice)['name']>;

export type { GasStationAction, GasStationSelector };
