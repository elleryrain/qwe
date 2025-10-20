import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TAdminCommandLevel,
    TAdminCommands,
    TAdminRules,
    TAdminRuleType,
    TAdminStats,
} from '../../../shared/types/Admin';
import type { TReportNewMessage } from '../../../shared/types/ReportChat';
import {
    type TReportDialogMessage,
    type TReportDialogPreview,
} from '../../../shared/types/ReportChat';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    closeAdmin: boolean;
    availableCommands: TAdminCommands | null;
    currentCommandsLevel: string | null;
    commandsLevels: TAdminCommandLevel[];
    ruleTypes: TAdminRuleType[];
    currentRulesId: TState['ruleTypes'][number]['emitId'] | null;
    currentRules: TAdminRules | null;
    stats: TAdminStats | null;
    requestsPreviews: TReportDialogPreview[];
    currentRequestId: TState['requestsPreviews'][number]['dialogId'] | null;
    requestMessages: TReportDialogMessage[];
    requestCommands: { label: string; value: string }[];
    sendRequestCommand: TState['requestCommands'][number]['value'] | null;
    newRequestMessage: TReportNewMessage | null;
};

const initialState: TState = {
    closeAdmin: false,
    availableCommands: null,
    currentCommandsLevel: null,
    commandsLevels: [],
    ruleTypes: [],
    currentRulesId: null,
    currentRules: null,
    stats: null,
    requestsPreviews: [],
    requestMessages: [],
    currentRequestId: '',
    requestCommands: [],
    sendRequestCommand: null,
    newRequestMessage: null,
};

const cefReducers = {
    /**
     * Ивент для закрытия админ-панели
     * @param state хранилище состояний
     * @param action.payload boolean флаг с закрытием на тру
     */
    closeAdmin: (state: TState, action: PayloadAction<TState['closeAdmin']>) => {
        state.closeAdmin = action.payload;
    },

    /**
     * Ивент для открытия обращения
     * @param state хранилище состояний
     * @param action.payload айди обращения
     */
    setNewRequest: (state: TState, action: PayloadAction<TState['currentRequestId']>) => {
        state.currentRequestId = action.payload;
    },

    /**
     * Ивент для выполнения одной из команд, доступных из чата
     * @param state хранилище состояний
     * @param action.payload value команды
     */
    sendRequestCommand: (state: TState, action: PayloadAction<TState['sendRequestCommand']>) => {
        state.sendRequestCommand = action.payload;
    },

    /**
     * Запрос на добавление(update onClient) нового сообщения в диалог
     * @param state хранилище состояний
     * @param action.payload данные нового сообщения
     */
    addNewRequestMessage: (state: TState, action: PayloadAction<TState['newRequestMessage']>) => {
        state.newRequestMessage = action.payload;
    },

    /**
     * Запрос изменение текущего раздела правил
     * @param state хранилище состояний
     * @param action.payload айди раздела
     */
    setNewCurrentRules: (state: TState, action: PayloadAction<TState['currentRulesId']>) => {
        state.currentRulesId = action.payload;
    },

    /**
     * Запрос изменение текущего раздела команд
     * @param state хранилище состояний
     * @param action.payload уровень раздела
     */
    setNewCurrentCommands: (
        state: TState,
        action: PayloadAction<TState['currentCommandsLevel']>,
    ) => {
        state.currentCommandsLevel = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'stats',
    'requestsPreviews',
    'currentRequestId',
    'availableCommands',
    'commandsLevels',
    'ruleTypes',
    'currentRules',
    'requestCommands',
    'requestMessages',
]);

const AdminSlice = createSlice({
    name: 'Admin',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default AdminSlice;

type AdminActions = Omit<typeof AdminSlice.actions, keyof typeof localReducers>;
type AdminAction = ActionsToMap<AdminActions>;
type AdminSelectors = typeof AdminSlice.selectors;
type AdminSelector = SelectorsToMap<AdminSelectors, (typeof AdminSlice)['name']>;

export type { AdminAction, AdminSelector };
