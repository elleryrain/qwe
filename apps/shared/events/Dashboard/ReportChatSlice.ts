import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    TNewReportDialogData,
    TReportDialogMessage,
    TReportDialogPreview,
    TReportNewMessage,
} from '../../../shared/types/ReportChat';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

type TState = {
    dialogList: null | TReportDialogPreview[];
    currentDialogId: null | string;
    cefCurrentDialogId: null | string;
    dialogMessages: null | TReportDialogMessage[];
    newMessageData: null | TReportNewMessage;
    newDialogData: null | TNewReportDialogData;
    isFeedbackModalVisible: boolean;
    feedbackRating: null | number;
};

const initialState: TState = {
    dialogList: [],
    currentDialogId: null,
    cefCurrentDialogId: null,
    dialogMessages: null,

    newMessageData: null,
    newDialogData: null,

    isFeedbackModalVisible: false,
    feedbackRating: null,
};

const selectors = getSelectors(initialState, [
    'dialogList',
    'isFeedbackModalVisible',
    'cefCurrentDialogId',
    'dialogMessages',
]);

const localReducers = {};

const cefReducers = {
    /**
     * Запрос на добавление(update onClient) нового сообщения в диалог
     * @param state хранилище состояний
     * @param action.payload данные нового сообщения
     */
    addNewMessage: (state: TState, action: PayloadAction<TState['newMessageData']>) => {
        state.newMessageData = action.payload;
    },

    /**
     * Запрос на создание(update onClient) нового диалога
     * @param state хранилище состояний
     * @param action.payload данные нового диалога
     */
    addNewDialog: (state: TState, action: PayloadAction<TState['newDialogData']>) => {
        state.newDialogData = action.payload;
    },

    /**
     * Говорим серверу id диалога, который хотим установить текущим:
     * @param state хранилище состояний
     * @param action.payload id выбранного диалога
     */
    setCurrentDialogId: (state: TState, action: PayloadAction<TState['cefCurrentDialogId']>) => {
        state.cefCurrentDialogId = action.payload;
    },

    /**
     * Отправляем на сервер высталенную юзером оценку саппорта:
     * @param state хранилище состояний
     * @param action.payload ожидаемые значения : 1,2,3,4,5,null
     */
    setFeedback: (state: TState, action: PayloadAction<TState['feedbackRating']>) => {
        state.feedbackRating = action.payload;
    },
};

const ReportChatSlice = createSlice({
    name: 'ReportChat',
    initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
        ...localReducers,
    },
    selectors: selectors,
});

export default ReportChatSlice;

type ReportChatActions = Omit<typeof ReportChatSlice.actions, keyof typeof localReducers>;
type ReportChatAction = ActionsToMap<ReportChatActions>;
type ReportChatSelectors = typeof ReportChatSlice.selectors;
type ReportChatSelector = SelectorsToMap<ReportChatSelectors, (typeof ReportChatSlice)['name']>;

export type { ReportChatAction, ReportChatSelector };
