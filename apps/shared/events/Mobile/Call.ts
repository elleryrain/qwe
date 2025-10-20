import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { ContactColors } from '../../../shared/types/Mobile';
import { type TContact } from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    callNumber: string;
    addingNumber: string;
    messageNumber: string;
    changeNumber: string;
    deleteNumber: string;
    blockNumber: string;
    errorForCalling: boolean;
    isStartedCall: boolean;
    avatarsList: string[];
    contactsList: TContact[];
    latestList: TContact[];
    callInfo: TContact | null;
    isResolvedCall: boolean;
    isRejectedCall: boolean;
    openedContact: TContact['emitId'] | null;
    contactData: {
        name: string;
        number: string;
        image?: string;
    };
    changeContact: {
        name: string;
        number: string;
        color: ContactColors;
        image: string;
    } | null;
    editContactId: string | null;
    isCallerMain: boolean;
};

const initialState: TState = {
    callNumber: '',
    addingNumber: '',
    messageNumber: '',
    changeNumber: '',
    deleteNumber: '',
    avatarsList: [],
    blockNumber: '',
    errorForCalling: false,
    contactsList: [],
    latestList: [],
    openedContact: null,
    callInfo: null,
    isStartedCall: false,
    isCallerMain: false,
    isResolvedCall: false,
    isRejectedCall: false,
    contactData: {
        name: '',
        number: '',
    },
    changeContact: null,
    editContactId: null,
};

const selectors = getSelectors(initialState, [
    'errorForCalling', // ошибка при наборе номера на сабмит
    'contactsList', // список контактов
    'latestList', // список последних контактов
    'callInfo', // информация о звонке
    'isStartedCall', // флаг ответа на звонок
    'changeContact', // информация о контакте если будет нажата кнопка изменения контакта
    'avatarsList', // список аватарок для контактов
    'isCallerMain', // инициатор звонка
]);

const cefReducers = {
    /**
     * Ивент отправки телефона для звонка и его валидации (переключение mobileCallLocation в MobileCallRoute.PHONE_CALL)
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForCall: (state: TState, action: PayloadAction<TState['callNumber']>) => {
        state.callNumber = action.payload;
    },

    /**
     * Ивент отправки телефона для создания контакта и его валидации (переключение mobileCallLocation в MobileCallRoute.NEW_CONTACT)
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForAdding: (state: TState, action: PayloadAction<TState['addingNumber']>) => {
        state.addingNumber = action.payload;
    },

    /**
     * Ивент отправки телефона для написания сообщения контакту и его валидации (переключение mobileLocation в MobileRoute.MESSAGES)
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForMessage: (state: TState, action: PayloadAction<TState['messageNumber']>) => {
        state.messageNumber = action.payload;
    },

    /**
     * Ивент отправки телефона для изменения контакта (переключение mobileLocation в MobileRoute.NEW_CONTACT), только это не продумано на дизайне
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForChange: (state: TState, action: PayloadAction<TState['changeNumber']>) => {
        state.changeNumber = action.payload;
    },

    /**
     * Ивент отправки айди для изменения контакта (переключение mobileLocation в MobileRoute.NEW_CONTACT)
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */
    sendContactForChange: (state: TState, action: PayloadAction<TState['editContactId']>) => {
        state.editContactId = action.payload;
    },

    /**
     * Ивент отправки телефона для удаления ячейки контакта
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForDelete: (state: TState, action: PayloadAction<TState['deleteNumber']>) => {
        state.deleteNumber = action.payload;
    },

    /**
     * Ивент отправки телефона для блокировки ячейки контакта
     * @param state хранилище состояний
     * @param action.payload номер телефона
     */

    sendNumberForToggleBlock: (state: TState, action: PayloadAction<TState['blockNumber']>) => {
        state.blockNumber = action.payload;
    },

    /**
     * Ответить на звонок
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */

    resolveCall: (state: TState, action: PayloadAction<TState['isResolvedCall']>) => {
        state.isResolvedCall = action.payload;
    },

    /**
     * Завершить звонок
     * @param state хранилище состояний
     * @param action.payload boolean флаг
     */

    rejectCall: (state: TState, action: PayloadAction<TState['isRejectedCall']>) => {
        state.isRejectedCall = action.payload;
    },

    /**
     * Создать контакт
     * @param state хранилище состояний
     * @param action.payload formData с именем и телефоном и аватаркой, если она выбрана
     */

    createContact: (state: TState, action: PayloadAction<TState['contactData']>) => {
        state.contactData = action.payload;
    },

    /**
     * Изменить контакт: можно поменять имя, номер или аватарку
     * @param state хранилище состояний
     * @param action.payload formData с именем/телефоном/аватаркой
     */

    changeContact: (state: TState, action: PayloadAction<TState['changeContact']>) => {
        state.changeContact = action.payload;
    },
};

const localReducers = {
    changeOpenedContact: (state: TState, action: PayloadAction<TState['openedContact']>) => {
        state.openedContact = action.payload;
    },
};

const CallSlice = createSlice({
    name: 'MobileCall',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default CallSlice;

type CallActions = Omit<typeof CallSlice.actions, keyof typeof localReducers>;
type MobileCallAction = ActionsToMap<CallActions>;
type CallSelectors = typeof CallSlice.selectors;
type MobileCallSelector = SelectorsToMap<CallSelectors, (typeof CallSlice)['name']>;

export type { MobileCallAction, MobileCallSelector };
