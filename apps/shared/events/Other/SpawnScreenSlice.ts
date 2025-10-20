import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { ISpawnPlace } from '../../../shared/types/SpawnScreen';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    places: ISpawnPlace[];
    selectedPlace: string | null;
};

const initialState: TState = {
    selectedPlace: null,
    places: [],
};

const cefReducers = {
    /**
     * Выбор места спауна
     * @param state хранилище состояний
     * @param action.payload emitId выбранного места
     */

    selectedPlace: (state: TState, action: PayloadAction<TState['selectedPlace']>) => {
        state.selectedPlace = action.payload;
    },
};

const selectors = getSelectors(initialState, ['places']);

const SpawnScreenSlice = createSlice({
    name: 'SpawnScreen',
    initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
    },
    selectors: selectors,
});

export default SpawnScreenSlice;

type SpawnScreenActions = typeof SpawnScreenSlice.actions;
type SpawnScreenAction = ActionsToMap<SpawnScreenActions>;
type SpawnScreenSelectors = typeof SpawnScreenSlice.selectors;
type SpawnScreenSelector = SelectorsToMap<SpawnScreenSelectors, (typeof SpawnScreenSlice)['name']>;

export type { SpawnScreenAction, SpawnScreenSelector };
