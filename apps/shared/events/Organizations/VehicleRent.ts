import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    IRentedVehicleInfo,
    ISelectedVehicleNotAvailable,
    vehicleRentType,
} from '../../../shared/types/Organizations';
import {
    type TVehicleRentColorSchema,
    type TVehicleRentItem,
} from '../../../shared/types/Organizations';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    colorSchema: TVehicleRentColorSchema | null;
    vehicles: TVehicleRentItem[] | null;
    vehicleRentType: vehicleRentType | null;
    bgImage: string;
    rentedVehicleInfo: IRentedVehicleInfo | null;
    selectedVehicleNotAvailable: ISelectedVehicleNotAvailable | null;
    rentalPeriod: number[];
};

const initialState: TState = {
    vehicleRentType: null,
    selectedVehicleNotAvailable: null,
    rentedVehicleInfo: null,
    rentalPeriod: [],
    bgImage: '',
    colorSchema: null,
    vehicles: [],
};

const cefReducers = {
    /**
     * Отправка выбранной пользователем машины
     * @param state хранилище состояний
     * @param action.payload срок аренды, тип оплаты, общая сумма, emitId машины
     */

    selectedCar: (
        state: TState,
        action: PayloadAction<NonNullable<TState['rentedVehicleInfo']>>,
    ) => {
        state.rentedVehicleInfo = action.payload;
    },
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const VehicleRentSlice = createSlice({
    name: 'VehicleRent',
    initialState,
    reducers: { ...selectors, ...cefReducers },
    selectors: selectors,
});

export default VehicleRentSlice;

type VehicleRentActions = typeof VehicleRentSlice.actions;
type VehicleRentAction = ActionsToMap<VehicleRentActions>;
type VehicleRentSelectors = typeof VehicleRentSlice.selectors;
type VehicleRentSelector = SelectorsToMap<VehicleRentSelectors, (typeof VehicleRentSlice)['name']>;

export type { VehicleRentAction, VehicleRentSelector };
