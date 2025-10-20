import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { GameType, IMiniGameConfig } from '../../../shared/types/HUD';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    openMiniGame: boolean;
    gameType: GameType | null;
    completed: boolean;
    config: IMiniGameConfig | null;
};

const initialState: TState = {
    openMiniGame: false,
    gameType: null,
    config: null,
    completed: false,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const cefDispatcher = {
    /**
     * Задание выполнено
     * @param state хранилище состояний
     * @param action.payload приходит true - выполнил
     */

    toggleMiniGame: (state: TState, action: PayloadAction<TState['completed']>) => {
        state.completed = action.payload;
    },
};

const MiniGameSlice = createSlice({
    name: 'MiniGame',
    initialState,
    reducers: { ...selectors, ...cefDispatcher },
    selectors: selectors,
});

export default MiniGameSlice;

type MiniGameActions = typeof MiniGameSlice.actions;
type MiniGameAction = ActionsToMap<MiniGameActions>;
type MiniGameSelectors = typeof MiniGameSlice.selectors;
type MiniGameSelector = SelectorsToMap<MiniGameSelectors, (typeof MiniGameSlice)['name']>;

export type { MiniGameAction, MiniGameSelector };
