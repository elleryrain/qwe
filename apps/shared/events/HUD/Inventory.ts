import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TBodyListRow,
    TCommonInventoryCell,
    TCommonListConfig,
    TInvProperty,
    TInvSettingsConfig,
    TInvSettingsElem,
    TInvSplitModalConfig,
    TTradeOffer,
} from '../../../shared/types/Inventory';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

type TState = {
    isOpened: boolean;
    isSettingsOpened: boolean;
    splitModalConfig: TInvSplitModalConfig | null;
    isTrade: boolean;
    isStorage: boolean;
    config: TInvSettingsConfig;
    settingsElems: TInvSettingsElem[];
    resetConfig: boolean | null;
    newSetting: Pick<TInvSettingsElem, 'emitId' | 'value'> | null;
    bodyList: TBodyListRow[];
    itemReposition: {
        initCellId: string;
        resultCellId: string;
        itemId: string;
    } | null;
    itemAction: { action: 'use' | 'drop'; itemId: string } | null;
    mainListConfig: TCommonListConfig | null;
    hotSlotsListConfig: TCommonListConfig | null;
    bagListConfig: TCommonListConfig | null;
    storageListConfig: TCommonListConfig | null;
    userPropertyList: (TInvProperty & { isInOffer: boolean })[];
    userTradeItems: TCommonInventoryCell[];
    tradeCommission: number;
    userMoneyOffer: number;
    userPropertyOffer: TInvProperty[];
    incomingTradeOffer:
        | (TTradeOffer & {
              items: TCommonInventoryCell[];
          })
        | null;
    isUserTradeSubmitted: boolean;
    isIncomingTradeSubmitted: boolean;
    closeTrade: boolean | null;
    addPropertyToOffer: string | null;
    isUserAcceptedTrade: boolean;
    splittedItemCount: number | null;
};

const initialState: TState = {
    splitModalConfig: null,
    isOpened: false,
    isTrade: false,
    isStorage: false,
    config: {
        isCondition: true,
        isNames: true,
        isPerson: true,
        isQuantity: true,
        isWeight: true,
        blur: 20,
        edgeDarkness: 80,
        centerDarkness: 30,
    },
    settingsElems: [],
    isSettingsOpened: false,
    resetConfig: null,
    newSetting: null,
    bodyList: [],
    itemReposition: null,
    itemAction: null,
    mainListConfig: null,
    hotSlotsListConfig: null,
    bagListConfig: null,
    storageListConfig: null,
    userTradeItems: [],
    tradeCommission: 0,
    userMoneyOffer: 0,
    userPropertyOffer: [],
    userPropertyList: [],
    isUserTradeSubmitted: false,
    incomingTradeOffer: null,
    isIncomingTradeSubmitted: false,
    closeTrade: null,
    addPropertyToOffer: null,
    isUserAcceptedTrade: false,
    splittedItemCount: null,
};

const cefReducers = {
    /**
     * Ивент для отправки настроек пользователя
     * @param state хранилище состояний
     * @param action.payload объект конфига настроек
     */
    sendResetConfig: (state: TState, action: PayloadAction<TState['resetConfig']>) => {
        state.resetConfig = action.payload;
    },

    /**
     * Ивент для отправки настроек пользователя
     * @param state хранилище состояний
     * @param action.payload объект конфига настроек
     */
    sendNewSetting: (state: TState, action: PayloadAction<TState['newSetting']>) => {
        state.newSetting = action.payload;
    },

    /**
     * Ивент для отправки данных о перемещении предмета
     * @param state хранилище состояний
     * @param action.payload объект перемещения: начальная ячейка, итоговая ячейка, айди предмета
     */
    sendItemReposition: (state: TState, action: PayloadAction<TState['itemReposition']>) => {
        state.itemReposition = action.payload;
    },

    /**
     * Ивент для отправки данных о действии с предметом
     * @param state хранилище состояний
     * @param action.payload объект действия: тип действия: использовать или выбросить, айди предмета
     */
    sendItemAction: (state: TState, action: PayloadAction<TState['itemAction']>) => {
        state.itemAction = action.payload;
    },

    /**
     * Ивент для отправки данных о закрытии инвентаря
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */
    closeInventory: (state: TState, action: PayloadAction<TState['isOpened']>) => {
        state.isOpened = action.payload;
    },

    /**
     * Ивент для отправки данных о закрытии трейда
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */
    sendCloseTrade: (state: TState, action: PayloadAction<TState['closeTrade']>) => {
        state.closeTrade = action.payload;
    },

    /**
     * Ивент для отправки данных о тугле принятия трейда
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */
    toggleIsUserTradeSubmitted: (
        state: TState,
        action: PayloadAction<TState['isUserTradeSubmitted']>,
    ) => {
        state.isUserTradeSubmitted = action.payload;
    },

    /**
     * Ивент для отправки денег которые пользователь добавляет к офферу
     * @param state хранилище состояний
     * @param action.payload число наличных
     */
    sendUserMoneyOffer: (state: TState, action: PayloadAction<TState['userMoneyOffer']>) => {
        state.userMoneyOffer = action.payload;
    },

    /**
     * Ивент для отправки айдишника собственности в трейд\удаление из трейда
     * @param state хранилище состояний
     * @param action.payload айди собственности
     */
    togglePropertyToOffer: (state: TState, action: PayloadAction<TState['addPropertyToOffer']>) => {
        state.addPropertyToOffer = action.payload;
    },

    /**
     * Ивент для отправки данных о подтверждении трейда пользователем
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */
    sendIsUserAcceptedTrade: (
        state: TState,
        action: PayloadAction<TState['isUserAcceptedTrade']>,
    ) => {
        state.isUserAcceptedTrade = action.payload;
    },

    /**
     * Ивент для отправки количества разделенного предмета
     * @param state хранилище состояний
     * @param action.payload количество предмета или null. Если null - игрок отменил действие
     */
    sendSplittedItemCount: (state: TState, action: PayloadAction<TState['splittedItemCount']>) => {
        state.splittedItemCount = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const HudInventory = createSlice({
    name: 'HudInventory',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default HudInventory;

type HudInventoryActions = Omit<typeof HudInventory.actions, keyof typeof localReducers>;
type HudInventoryAction = ActionsToMap<HudInventoryActions>;
type HudInventorySelectors = typeof HudInventory.selectors;
type HudInventorySelector = SelectorsToMap<HudInventorySelectors, (typeof HudInventory)['name']>;

export type { HudInventoryAction, HudInventorySelector };
