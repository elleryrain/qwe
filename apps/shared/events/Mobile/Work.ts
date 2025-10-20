import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TMobileWork, TMobileWorkDays } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    worksList: TMobileWork[];
    worksDay: TMobileWorkDays;
};

const initialState: TState = {
    worksList: [],
    worksDay: 'пн',
};

const cefReducers = {
    /**
     * Ивент для перехода к выбранному дню, при установке дня приходит новый список работ
     * @param state хранилище состояний
     * @param action.payload название дня
     */
    setDay: (state: TState, action: PayloadAction<TState['worksDay']>) => {
        state.worksDay = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['worksList', 'worksDay']);

const WorkSlice = createSlice({
    name: 'MobileWork',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default WorkSlice;

type WorkActions = Omit<typeof WorkSlice.actions, keyof typeof localReducers>;
type MobileWorkAction = ActionsToMap<WorkActions>;
type WorkSelectors = typeof WorkSlice.selectors;
type MobileWorkSelector = SelectorsToMap<WorkSelectors, (typeof WorkSlice)['name']>;

export type { MobileWorkAction, MobileWorkSelector };
