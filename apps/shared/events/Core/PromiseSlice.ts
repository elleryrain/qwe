import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TInventoryItem } from '../../../shared/types/Inventory';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';

export type TInitialState = {
    carList: TInventoryItem[];
    openCarId: number | null;
};

const initialState: TInitialState = {
    carList: Array(20)
        .fill(null)
        .map((_, index) => ({
            id: 36 + index + 1,
            position: index,
            elem: null,
        })),
    openCarId: null,
};

const promiseSelectors = {
    carListAns: (state: TInitialState, action: PayloadAction<TInitialState['carList']>) => {
        state.carList = action.payload;
    },
};

const promiseReducers = {
    carListReq: (state: TInitialState, action: PayloadAction<TInitialState['openCarId']>) => {
        state.openCarId = action.payload;
    },
};

const PromiseSlice = createSlice({
    name: 'Promise',
    initialState: initialState,
    reducers: { ...promiseReducers, ...promiseSelectors },
    selectors: promiseSelectors,
});

export default PromiseSlice;

type PromiseActions = ActionsToMap<typeof PromiseSlice.actions>;
type PromiseSelectors = SelectorsToMap<
    typeof PromiseSlice.selectors,
    (typeof PromiseSlice)['name']
>;

export type { PromiseActions, PromiseSelectors };
