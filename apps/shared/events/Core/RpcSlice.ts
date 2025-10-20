import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TAuthPageType, TRegConfirmData } from '../../../shared/types/Auth';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';

const initialForm = '' as TAuthPageType;
const initialCefCurrentForm = {} as TRegConfirmData;

const initialState = {
    currentForm: initialForm,
    cefCurrentForm: initialCefCurrentForm,
    currentLocation: '',
    cefLocation: '',
};

const rpcSelectors = {
    currentForm: (state: typeof initialState, action: PayloadAction<TAuthPageType>) => {
        state.currentForm = action.payload;
    },
    currentLocation: (state: typeof initialState, action: PayloadAction<string>) => {
        state.currentLocation = action.payload;
    },
};

const cefReducers = {
    cefCurrentForm: (state: typeof initialState, action: PayloadAction<TRegConfirmData>) => {
        state.cefCurrentForm = action.payload;
    },
    cefLocation: (state: typeof initialState, action: PayloadAction<string>) => {
        state.cefLocation = action.payload;
    },
};

const RpcSlice = createSlice({
    name: 'Rpc',
    initialState: initialState,
    reducers: {
        ...rpcSelectors,
        ...cefReducers,
    },
    selectors: rpcSelectors,
});

export default RpcSlice;

type RpcActions = Omit<ActionsToMap<typeof RpcSlice.actions>, keyof RpcSelectors>;
type RpcSelectors = SelectorsToMap<typeof RpcSlice.selectors, (typeof RpcSlice)['name']>;

export type { RpcActions, RpcSelectors };
