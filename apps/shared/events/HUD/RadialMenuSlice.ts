import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TInteraction } from '../../../shared/types/Interaction';
import type { TInventoryItem } from '../../../shared/types/Inventory';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    interactionsList: TInteraction[];
    parentId: string | null;
    clickedInteraction: string | null;
    backToParent: string | null;
    isVisibleFlag: boolean;
    isVisibleInventoryFlag: boolean;
    myInventoryList: TInventoryItem[];
    myOfferList: TInventoryItem[];
    otherList: TInventoryItem[];
    otherExchangeName: string;
    myReady: boolean;
    otherReady: boolean;
    changeFlag: boolean;
    targetName: string;
};

const initialState: TState = {
    interactionsList: [],
    parentId: null,
    clickedInteraction: null,
    backToParent: null,
    isVisibleFlag: false,
    isVisibleInventoryFlag: false,
    myInventoryList: [],
    myOfferList: [],
    otherList: [],
    otherExchangeName: '',
    myReady: false,
    otherReady: false,
    changeFlag: false,
    targetName: '',
};

const selectors = getSelectors(initialState, [
    'interactionsList',
    'parentId',
    'isVisibleFlag',
    'otherReady',
    'myReady',
    'otherExchangeName',
    'otherList',
    'myOfferList',
    'myInventoryList',
    'isVisibleInventoryFlag',
    'targetName',
]);

const cefReducers = {
    /**
     * Отправка id нажатой интерактивной кнопки
     * @param state хранилище состояний
     * @param action.payload id нажатой интерактивной кнопки
     */

    setClickedInteraction: (state: TState, action: PayloadAction<TState['clickedInteraction']>) => {
        state.clickedInteraction = action.payload;
    },

    /**
     * Отправка флага необходимости возвращения к родителю
     * @param state хранилище состояний
     * @param action.payload флаг необходимости
     */
    setBackToParent: (state: TState, action: PayloadAction<TState['backToParent']>) => {
        state.backToParent = action.payload;
    },

    /**
     * Отправка флага обмена
     * @param state хранилище состояний
     * @param action.payload флаг необходимости
     */
    changeFlag: (state: TState, action: PayloadAction<TState['changeFlag']>) => {
        state.changeFlag = action.payload;
    },
};

const RadialMenuSlice = createSlice({
    name: 'RadialMenu',
    initialState,

    reducers: {
        ...selectors,
        ...cefReducers,
    },

    selectors: selectors,
});

export default RadialMenuSlice;

type RadialMenuActions = typeof RadialMenuSlice.actions;
type RadialMenuAction = ActionsToMap<RadialMenuActions>;
type RadialMenuSelectors = typeof RadialMenuSlice.selectors;
type RadialMenuSelector = SelectorsToMap<RadialMenuSelectors, typeof RadialMenuSlice.name>;

export type { RadialMenuAction, RadialMenuSelector };
