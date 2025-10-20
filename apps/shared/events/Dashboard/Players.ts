import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TPlayerInfo,
    TPlayersNotification,
    TSortObject,
    TSortValues,
} from '../../../shared/types/Players';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

type TState = {
    sortedPlayersInfo: TPlayerInfo[];
    sortStates: TSortObject[];
    changeSortValue: TSortValues | null;
    onlineNow: number;
    searchValue: string;
    serverBoosts: string[];
    notifications: TPlayersNotification[];
};

const initialState: TState = {
    onlineNow: 0,
    sortedPlayersInfo: [],
    sortStates: [],
    changeSortValue: null,
    searchValue: '',
    serverBoosts: [],
    notifications: [],
};

const cefReducers = {
    /**
     * Ивент для тугла сортировки, посылает велью сортировки, чтобы убрать\добавить его к выбранным сортировкам
     * @param state хранилище состояний
     * @param action.payload велью сортировки, которое нужно тугглить
     */
    toggleSortValue: (state: TState, action: PayloadAction<TState['changeSortValue']>) => {
        state.changeSortValue = action.payload;
    },

    /**
     * Ивент для отправки строки для поиска игроков по никам
     * @param state хранилище состояний
     * @param action.payload строка, по которой нужно сортировать массив игроков
     */
    sendSearchValue: (state: TState, action: PayloadAction<TState['searchValue']>) => {
        state.searchValue = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'sortedPlayersInfo',
    'sortStates',
    'onlineNow',
    'serverBoosts',
    'notifications',
]);

const PlayersSlice = createSlice({
    name: 'Players',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default PlayersSlice;

type PlayersActions = Omit<typeof PlayersSlice.actions, keyof typeof localReducers>;
type PlayersAction = ActionsToMap<PlayersActions>;
type PlayersSelectors = typeof PlayersSlice.selectors;
type PlayersSelector = SelectorsToMap<PlayersSelectors, (typeof PlayersSlice)['name']>;

export type { PlayersAction, PlayersSelector };
