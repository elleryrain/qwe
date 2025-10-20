import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type React from 'react';
import type { TIndicator, TRadio } from '../../types/HUD';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    aspectRatio: number;
    hp: TIndicator;
    hunger: TIndicator;
    armor: TIndicator | null;
    drug: TIndicator | null;
    alcohol: TIndicator | null;
    oxygen: TIndicator | null;
    playersCount: number;
    money: number;
    bankMoney: number;
    vrCoins: number;
    serverIndex: number;
    searchLvl: number;
    radioList: TRadio[];
    staticId: string;
    playerName: string;
    playerLvl: TIndicator | null;
    playerFine: number;
    renderError: { error: Error; errorInfo: React.ErrorInfo } | null;
    ammo: (TIndicator & { icon: string }) | null;
    time: string | null;
    isControlDisabled: boolean;
    isHudVisible: boolean;
};

const initialState: TState = {
    aspectRatio: 1.5,
    ammo: null,
    hp: {
        max: 100,
        current: 0,
    },
    hunger: {
        max: 100,
        current: 0,
    },
    armor: {
        max: 100,
        current: 0,
    },
    drug: null,
    alcohol: null,
    oxygen: {
        max: 100,
        current: 0,
    },
    playersCount: 1,
    money: 0,
    bankMoney: 0,
    vrCoins: 0,
    serverIndex: 1,
    searchLvl: 0,
    radioList: [],
    staticId: '',
    playerName: '',
    playerLvl: null,
    playerFine: 0,
    renderError: null,
    time: null,
    isControlDisabled: false,
    isHudVisible: true,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const cefReducers = {
    /**
     * Ивент для отправки ошибки схлопывания интерфейса
     * @param state хранилище состояний
     * @param action.payload один из вариантов Error
     */
    sendError: (state: TState, action: PayloadAction<TState['renderError']>) => {
        state.renderError = action.payload;
    },
    sendIsControlDisabled: (state: TState, action: PayloadAction<TState['isControlDisabled']>) => {
        state.isControlDisabled = action.payload;
    },

    toggleIsHudVisible: (state: TState) => {
        state.isHudVisible = !state.isHudVisible;
    },
};

const GlobalSlice = createSlice({
    name: 'Global',
    initialState,
    reducers: { ...selectors, ...cefReducers },
    selectors: selectors,
});

export default GlobalSlice;

type GlobalActions = typeof GlobalSlice.actions;
type GlobalAction = ActionsToMap<GlobalActions>;
type GlobalSelectors = typeof GlobalSlice.selectors;
type GlobalSelector = SelectorsToMap<GlobalSelectors, (typeof GlobalSlice)['name']>;

export type { GlobalAction, GlobalSelector };
