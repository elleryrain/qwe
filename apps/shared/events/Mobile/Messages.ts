import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import {
    type TMessageContact,
    type TMobileChatMessage,
    type TMobileMessagePreview,
    type TMobileNewMessage,
} from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    previewMessages: TMobileMessagePreview[];
    previewNotifyId: TState['previewMessages'][number]['emitId'] | null;
    deletePreviewMessage: TState['previewMessages'][number]['emitId'] | null;
    createAccount: TState['previewMessages'][number]['emitId'] | null;
    callAccount: TState['previewMessages'][number]['emitId'] | null;
    blockAccount: TState['previewMessages'][number]['emitId'] | null;
    messagesContacts: TMessageContact[];
    mobileChatMessages: TMobileChatMessage[] | null;
    newMessage: TMobileNewMessage | null;
    newMessageFromContact: TMobileNewMessage | null;
    chatWithAccount: TMessageContact | null;
};

const initialState: TState = {
    chatWithAccount: null,
    newMessage: null,
    newMessageFromContact: null,
    previewMessages: [],
    previewNotifyId: null,
    deletePreviewMessage: null,
    createAccount: null,
    callAccount: null,
    blockAccount: null,
    messagesContacts: [],
    mobileChatMessages: [],
};

const selectors = getSelectors(initialState, [
    'previewMessages',
    'messagesContacts',
    'mobileChatMessages',
    'chatWithAccount',
]);

const cefReducers = {
    /**
     * Ивент для отправки сообщений
     * @param state хранилище состояний
     * @param action.payload айди получателя для отправки и строка с текстом сообщения
     */
    createNewMessage: (state: TState, action: PayloadAction<TState['newMessage']>) => {
        state.newMessage = action.payload;
    },

    /**
     * Ивент для отправки сообщений из списка контактов
     * @param state хранилище состояний
     * @param action.payload айди получателя для отправки и строка с текстом сообщения
     */
    createNewMessageFromContact: (
        state: TState,
        action: PayloadAction<TState['newMessageFromContact']>,
    ) => {
        state.newMessageFromContact = action.payload;
    },

    /**
     * Ивент для удаления сообщений
     * @param state хранилище состояний
     * @param action.payload айди сообщения для удаления
     */
    deleteMessage: (
        state: TState,
        action: PayloadAction<TState['previewMessages'][number]['emitId']>,
    ) => {
        state.deletePreviewMessage = action.payload;
    },

    /**
     * Ивент для создания нового контакта из сообщений, нужно поменять роут на MobileRoute.CALL, MobileCallRoute.NEW_CONTACT
     * @param state хранилище состояний
     * @param action.payload айди контакта для создания
     */
    createAccount: (
        state: TState,
        action: PayloadAction<TState['previewMessages'][number]['emitId']>,
    ) => {
        state.createAccount = action.payload;
    },

    /**
     * Ивент для вызова контакта из сообщений, нужно поменять роут на MobileRoute.CALL, MobileCallRoute.PHONE_CALL
     * @param state хранилище состояний
     * @param action.payload айди контакта для вызова
     */
    callAccount: (
        state: TState,
        action: PayloadAction<TState['previewMessages'][number]['emitId']>,
    ) => {
        state.callAccount = action.payload;
    },

    /**
     * Ивент для блокировки контакта
     * @param state хранилище состояний
     * @param action.payload айди контакта для блока
     */
    blockAccount: (
        state: TState,
        action: PayloadAction<TState['previewMessages'][number]['emitId']>,
    ) => {
        state.blockAccount = action.payload;
    },

    /**
     * Ивент для перехода в чат с пользователем, нужно изменить роут на MessagesRoute.CHAT и передать сообщения в mobileChatMessages
     * @param state хранилище состояний
     * @param action.payload контакт пользователя, чат с которым нужно открыть
     */
    startChatWithAccount: (state: TState, action: PayloadAction<TState['chatWithAccount']>) => {
        state.chatWithAccount = action.payload;
    },
};

const localReducers = {
    changePreviewNotify: (state: TState, action: PayloadAction<TState['previewNotifyId']>) => {
        state.previewNotifyId = action.payload;
    },
};

const MessagesSlice = createSlice({
    name: 'MobileMessages',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default MessagesSlice;

type MessagesActions = Omit<typeof MessagesSlice.actions, keyof typeof localReducers>;
type MobileMessagesAction = ActionsToMap<MessagesActions>;
type MessagesSelectors = typeof MessagesSlice.selectors;
type MobileMessagesSelector = SelectorsToMap<MessagesSelectors, (typeof MessagesSlice)['name']>;

export type { MobileMessagesAction, MobileMessagesSelector };
