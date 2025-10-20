import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    openLicensePlate: boolean;
    generatedLicensePlate: {
        vehicleNumber: number;
        vehicleNumberLetters: string;
    } | null;
    newLicensePlate: {
        isSubmitted: true;
        vehicleNumberRegion: number;
    } | null;
    regenerateLicensePlate: true | null;
};

const initialState: TState = {
    openLicensePlate: false,
    newLicensePlate: null,
    generatedLicensePlate: null,
    regenerateLicensePlate: null,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const cefReducers = {
    /**
     * Показываем/скрываем выбор номерного знака
     * @param state хранилище состояний
     * @param action.payload приходит boolean
     */

    toggleLicensePlate: (state: TState, action: PayloadAction<TState['openLicensePlate']>) => {
        state.openLicensePlate = action.payload;
    },

    /**
     * Новый номерной знак
     * @param state хранилище состояний
     * @param action.payload приходит объект newLicensePlate, когда человек забрал номер
     */

    submitNewLicensePlate: (state: TState, action: PayloadAction<TState['newLicensePlate']>) => {
        state.newLicensePlate = action.payload;
    },

    /**
     * Новый номерной знак
     * @param state хранилище состояний
     * @param action.payload приходит объект newLicensePlate, когда человек забрал номер
     */
    toggleRegenerateLicensePlate: (
        state: TState,
        action: PayloadAction<TState['regenerateLicensePlate']>,
    ) => {
        state.regenerateLicensePlate = action.payload;
    },
};

const LicensePlateSlice = createSlice({
    name: 'LicensePlate',
    initialState,
    reducers: { ...selectors, ...cefReducers },
    selectors: selectors,
});

export default LicensePlateSlice;

type LicensePlateActions = typeof LicensePlateSlice.actions;
type LicensePlateAction = ActionsToMap<LicensePlateActions>;
type LicensePlateSelectors = typeof LicensePlateSlice.selectors;
type LicensePlateSelector = SelectorsToMap<
    LicensePlateSelectors,
    (typeof LicensePlateSlice)['name']
>;

export type { LicensePlateAction, LicensePlateSelector };
