import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    TSpecAdminData,
    TSpecCategory,
    TSpecCommands,
    TSpecHint,
    TSpecPlayerData,
} from '../../../shared/types/SpecMenu';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    playerInfo: TSpecAdminData | null;
    isOpened: boolean;
    isCommandMenuOpened: boolean;
    hints: TSpecHint[];
    allCommands: TSpecCommands[];
    sendCommand: TState['allCommands'][number][number]['emitId'] | null;
    categories: TSpecCategory[];
    playerCategories: string[];
    playerData: TSpecPlayerData[];
    playerSearch: string | null;
    searchResult: { emitId: string; title: string }[];
    spectatePlayer: string | null;
    tpToPlayer: string | null;
    searchValue: string | null;
};

const initialState: TState = {
    isOpened: false,
    isCommandMenuOpened: false,
    playerInfo: null,
    hints: [],
    allCommands: [],
    sendCommand: null,
    categories: [],
    playerCategories: [],
    playerData: [],
    playerSearch: null,
    searchResult: [],
    searchValue: null,
    spectatePlayer: null,
    tpToPlayer: null,
};

const cefReducers = {
    /**
     * Ивент для отправки команды
     * @param state хранилище состояний
     * @param action.payload айди команды
     */
    sendCommand: (state: TState, action: PayloadAction<TState['sendCommand']>) => {
        state.sendCommand = action.payload;
    },

    /**
     * Ивент для отправки айди игрока за которым нужно наблюдать
     * @param state хранилище состояний
     * @param action.payload строка айди
     */
    sendSpectatePlayer: (state: TState, action: PayloadAction<TState['spectatePlayer']>) => {
        state.spectatePlayer = action.payload;
    },

    /**
     * Ивент для отправки айди игрока к которому телепортироваться
     * @param state хранилище состояний
     * @param action.payload строка айди
     */
    sendTpToPlayer: (state: TState, action: PayloadAction<TState['tpToPlayer']>) => {
        state.tpToPlayer = action.payload;
    },

    /**
     * Ивент для отправки значения поиска
     * @param state хранилище состояний
     * @param action.payload искомая строка
     */
    sendSearch: (state: TState, action: PayloadAction<TState['searchValue']>) => {
        state.searchValue = action.payload;
    },

    /**
     * Ивент для закрытия спек меню
     * @param state хранилище состояний
     * @param action.payload булеан флаг со значением фолс
     */
    closeMenu: (state: TState, action: PayloadAction<TState['isOpened']>) => {
        state.isOpened = action.payload;
    },

    /**
     * Ивент для переключение состояния меню команд
     * @param state хранилище состояний
     * @param action.payload булеан флаг об открытии меню команд
     */
    toggleCommandMenu: (state: TState, action: PayloadAction<TState['isCommandMenuOpened']>) => {
        state.isCommandMenuOpened = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'hints',
    'allCommands',
    'isOpened',
    'isCommandMenuOpened',
    'playerInfo',
    'categories',
    'playerData',
    'playerCategories',
    'searchResult',
]);

const SpecMenuSlice = createSlice({
    name: 'SpecMenu',
    initialState: initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
        ...localReducers,
    },
    selectors: selectors,
});

export default SpecMenuSlice;

type SpecMenuActions = Omit<typeof SpecMenuSlice.actions, keyof typeof localReducers>;
type SpecMenuAction = ActionsToMap<SpecMenuActions>;
type SpecMenuSelectors = typeof SpecMenuSlice.selectors;
type SpecMenuSelector = SelectorsToMap<SpecMenuSelectors, (typeof SpecMenuSlice)['name']>;

export type { SpecMenuAction, SpecMenuSelector };
