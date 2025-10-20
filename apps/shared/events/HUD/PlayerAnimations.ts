import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    isOpened: boolean;
    categories: { label: string; emitId: string; isActive: boolean }[];
    newCategory: string | null;
    newFavorite: string | null;
    sortedItems: { label: string; emitId: string; isFavorite: boolean }[];
    newAnimation: string | null;
    searchQuery: string | null;
    closeAnimMenu: true | null;
};

const initialState: TState = {
    isOpened: false,
    categories: [],
    newCategory: null,
    newFavorite: null,
    newAnimation: null,
    searchQuery: null,
    sortedItems: [],
    closeAnimMenu: null,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const cefDispatcher = {
    /**
     * Отправка новой категории
     * @param state хранилище состояний
     * @param action.payload emitId новой категории
     */
    sendNewAnimation: (state: TState, action: PayloadAction<TState['newAnimation']>) => {
        state.newAnimation = action.payload;
    },

    /**
     * Отправка запроса поиска
     * @param state хранилище состояний
     * @param action.payload запрос поиска
     */
    sendSearchQuery: (state: TState, action: PayloadAction<TState['searchQuery']>) => {
        state.searchQuery = action.payload;
    },

    /**
     * Отправка закртия модалки
     * @param state хранилище состояний
     * @param action.payload тру
     */
    sendCloseAnimations: (state: TState, action: PayloadAction<TState['closeAnimMenu']>) => {
        state.closeAnimMenu = action.payload;
    },

    /**
     * Отправка новой категории
     * @param state хранилище состояний
     * @param action.payload emitId новой категории
     */
    setNewCategory: (state: TState, action: PayloadAction<TState['newCategory']>) => {
        state.newCategory = action.payload;
    },

    /**
     * Изменение isFavorite у айтема
     * @param state хранилище состояний
     * @param action.payload emitId айтема
     */
    toggleNewFavorite: (state: TState, action: PayloadAction<TState['newFavorite']>) => {
        state.newFavorite = action.payload;
    },
};

const PlayerAnimationsSlice = createSlice({
    name: 'PlayerAnimations',
    initialState,
    reducers: { ...selectors, ...cefDispatcher },
    selectors: selectors,
});

export default PlayerAnimationsSlice;

type PlayerAnimationsActions = typeof PlayerAnimationsSlice.actions;
type PlayerAnimationsAction = ActionsToMap<PlayerAnimationsActions>;
type PlayerAnimationsSelectors = typeof PlayerAnimationsSlice.selectors;
type PlayerAnimationsSelector = SelectorsToMap<
    PlayerAnimationsSelectors,
    (typeof PlayerAnimationsSlice)['name']
>;

export type { PlayerAnimationsAction, PlayerAnimationsSelector };
