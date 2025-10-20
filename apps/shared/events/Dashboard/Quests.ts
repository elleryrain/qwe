import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TCurrentQuest, TQuestAction, TQuestsConfig } from '../../../shared/types/Quests';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    currentQuest: TCurrentQuest | null;
    questAction: TQuestAction | null;
    questsConfig: TQuestsConfig | null;
    newCurrentQuestId: TQuestsConfig['questsItems'][number][number]['emitId'] | null;
};

const initialState: TState = {
    currentQuest: null,
    questAction: null,
    questsConfig: null,
    newCurrentQuestId: null,
};

const cefReducers = {
    /**
     * Отправляем экшн для квеста, если тру - построить маршрут, если фолс - отказаться от квеста
     * @param state хранилище состояний
     * @param action.payload объект с айди квеста и булеан флажком
     */
    sendQuestAction: (state: TState, action: PayloadAction<TState['questAction']>) => {
        state.questAction = action.payload;
    },

    /**
     * Отправляем  квест, который нужно засетать в currentQuest
     * @param state хранилище состояний
     * @param action.payload айди кветса
     */
    sendNewCurrentQuestId: (state: TState, action: PayloadAction<TState['newCurrentQuestId']>) => {
        state.newCurrentQuestId = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['currentQuest', 'questsConfig']);

const QuestsSlice = createSlice({
    name: 'Quests',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default QuestsSlice;

type QuestsActions = Omit<typeof QuestsSlice.actions, keyof typeof localReducers>;
type QuestsAction = ActionsToMap<QuestsActions>;
type QuestsSelectors = typeof QuestsSlice.selectors;
type QuestsSelector = SelectorsToMap<QuestsSelectors, (typeof QuestsSlice)['name']>;

export type { QuestsAction, QuestsSelector };
