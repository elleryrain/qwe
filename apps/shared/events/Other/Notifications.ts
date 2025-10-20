import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TInfoNotification, TMoneyNotification } from '../../../shared/types/HUD';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    infoNotifications: TInfoNotification[];
    moneyNotifications: TMoneyNotification[];
    submitOfferNotify: { value: boolean; id: string } | null;
    hideInfoNotify: boolean | null;
};

const initialState: TState = {
    infoNotifications: [],
    moneyNotifications: [],
    hideInfoNotify: null,
    submitOfferNotify: null,
};

const localReducers = {
    resetHideInfoNotify: (state: TState) => {
        state.hideInfoNotify = false;
    },

    removeInfoNotification: (state: TState) => {
        state.infoNotifications = state.infoNotifications.slice(1);
    },

    removeMoneyNotification: (state: TState) => {
        state.moneyNotifications = state.moneyNotifications.slice(1);
    },
};

const cefReducers = {
    /**
     * Отправка результата уведомления с предложением
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */

    sendOfferNotifyRes: (state: TState, action: PayloadAction<TState['submitOfferNotify']>) => {
        state.submitOfferNotify = action.payload;
    },
};

const selectors = getSelectors(initialState, [
    'hideInfoNotify',
    'moneyNotifications',
    'infoNotifications',
]);

const NotificationsSlice = createSlice({
    name: 'Notifications',
    initialState,
    reducers: {
        ...selectors,
        ...localReducers,
        ...cefReducers,
    },
    selectors: selectors,
});

export default NotificationsSlice;

type NotificationsActions = Omit<typeof NotificationsSlice.actions, keyof typeof localReducers>;
type NotificationsAction = ActionsToMap<NotificationsActions>;
type NotificationsSelectors = typeof NotificationsSlice.selectors;
type NotificationsSelector = SelectorsToMap<
    NotificationsSelectors,
    (typeof NotificationsSlice)['name']
>;

export type { NotificationsAction, NotificationsSelector };
