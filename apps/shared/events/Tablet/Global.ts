import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    isOpened: boolean;
};

const initialState: TState = {
    isOpened: false,
};

const cefReducers = {
    /**
     * Ивент для закрытия планшета
     * @param state хранилище состояний
     * @param action.payload boolean flag
     */
    closeTablet: (state: TState, action: PayloadAction<TState['isOpened']>) => {
        state.isOpened = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['isOpened']);

const TabletGlobalSlice = createSlice({
    name: 'TabletGlobal',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default TabletGlobalSlice;

type TabletGlobalActions = Omit<typeof TabletGlobalSlice.actions, keyof typeof localReducers>;
type TabletGlobalAction = ActionsToMap<TabletGlobalActions>;
type TabletGlobalSelectors = typeof TabletGlobalSlice.selectors;
type TabletGlobalSelector = SelectorsToMap<
    TabletGlobalSelectors,
    (typeof TabletGlobalSlice)['name']
>;

export type { TabletGlobalAction, TabletGlobalSelector };
