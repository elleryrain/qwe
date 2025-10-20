import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { type TModalConfig, type TTransactionValue } from '../../../shared/types/UserDecisionModal';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

type TState = {
    isAccepted: { id: string | null; result: boolean | null };
    inputValue: { id: string | null; result: string | number | null };
    transactionValue: { id: string | null; result: TTransactionValue | null };
    selectedId: { id: string | null; result: string | null };
    config: TModalConfig | null;
    dataFormBtnClick: string | null;
    payAnwser: {
        isAccepted: boolean | null;
        money: number | null;
        anotherPlayerStaticId: string | null;
    };
};

const initialState: TState = {
    isAccepted: { id: null, result: false },
    inputValue: { id: null, result: null },
    selectedId: { id: null, result: null },
    transactionValue: { id: null, result: null },
    config: null,
    dataFormBtnClick: null,
    payAnwser: { isAccepted: null, money: null, anotherPlayerStaticId: null },
};
const cefReducers = {
    /**
     * Отправка ответа модалки типа notification и confirm
     * true/false - ответ пользователя по нажатию на одну из кнопок
     * null - если пользователь ничего не нажал
     * @param state хранилище состояний
     * @param action.payload boolean
     */
    submitBooleanAnswer: (state: TState, action: PayloadAction<TState['isAccepted']>) => {
        state.isAccepted = action.payload;
    },

    /**
     * Отправка ответа модалки с инпутом
     * @param state хранилище состояний
     * @param action.payload значение инпута, null - если пользователь отказался вводить значение
     */
    submitInputValue: (state: TState, action: PayloadAction<TState['inputValue']>) => {
        state.inputValue = action.payload;
    },

    /**
     * Отправка ответа модалки с транзакцией
     * @param state хранилище состояний
     * @param action.payload значения названия транзакции и размера, null - если пользователь отказался вводить
     */

    submitTransactionValue: (state: TState, action: PayloadAction<TState['transactionValue']>) => {
        state.transactionValue = action.payload;
    },

    /**
     * Отправка ответа модалки со списком
     * @param state хранилище состояний
     * @param action.payload  id выбранного элемента, null - если пользователь ничего не выбрал
     */
    submitSelectedId: (state: TState, action: PayloadAction<TState['selectedId']>) => {
        state.selectedId = action.payload;
    },

    /**
     * Отправка ответа модалки с датой
     * @param state хранилище состояний
     * @param action.payload  эмит id кнопки по которой кликнул игрок
     */
    sendDataFormBtnClick: (state: TState, action: PayloadAction<TState['dataFormBtnClick']>) => {
        state.dataFormBtnClick = action.payload;
    },

    /**
     * Отправка ответа модалки с переводом денег
     * @param state
     * @param action
     */
    submitPayAnswer: (state: TState, action: PayloadAction<TState['payAnwser']>) => {
        state.payAnwser = action.payload;
    },
};

const selectors = getSelectors(initialState, ['config']);

const UserDecisionModalSlice = createSlice({
    name: 'UserDecisionModal',
    initialState: initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
    },
    selectors: selectors,
});

export default UserDecisionModalSlice;

type UserDecisionModalActions = typeof UserDecisionModalSlice.actions;
type UserDecisionModalAction = ActionsToMap<UserDecisionModalActions>;
type UserDecisionModalSelectors = typeof UserDecisionModalSlice.selectors;
type UserDecisionModalSelector = SelectorsToMap<
    UserDecisionModalSelectors,
    (typeof UserDecisionModalSlice)['name']
>;

export type { UserDecisionModalAction, UserDecisionModalSelector };
