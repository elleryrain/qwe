import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TDonationCurrencyCourse,
    TDonationShopItem,
    TDonationShopPaymentType,
    TDonationShopSetItem,
    TItemsPagesRouterConfig,
} from '../../types/DonationShop';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
    buyItem: string | null;
    lastChance: TDonationShopItem;
    bestOffer: TDonationShopItem[];
    recommendations: TDonationShopItem[];
    donationDesc: string;
    currencyCourse: TDonationCurrencyCourse;
    coinBalance: number;
    itemsPagesRouterConfig: TItemsPagesRouterConfig | null;
    promoCode: string | null;
    search: string | null;
    sort: string | null;
    sortOptions: { label: string; value: string }[];
    paymentTypes: TDonationShopPaymentType[];
    chosenPayment: TDonationShopPaymentType['emitId'] | null;
    password: string | null;
    sets: TDonationShopSetItem[];
    boughtItemId: number | null;
};

const initialState: TState = {
    buyItem: null,
    lastChance: { name: '', price: 1400, image: '', type: 'default' },
    bestOffer: [],
    recommendations: [],
    donationDesc:
        'За VRussia Coins можно приобрести: уникальный транспорт, недвижимость, бизнес, игровую валюту, и многое другое. После оплаты VC будут начислены на ваш счёт на игровом сервере автоматически. В случае, если Вы неправильно ввели данные, перевода средств на нужный аккаунт не будет.',
    coinBalance: 0,
    currencyCourse: { rub: 1, coin: 2, cash: 400 },
    itemsPagesRouterConfig: {
        routes: ['cases', 'accounts', 'sets', 'vehicles', 'clothes', 'upgrades'],
        titles: {
            cases: 'Кейсы',
            accounts: 'VIP-аккаунт',
            sets: 'Наборы',
            vehicles: 'Транспорт',
            clothes: 'Одежда',
            upgrades: 'Улучшения',
        },
        icons: {
            cases: 'cases.svg',
            accounts: 'accounts.svg',
            sets: 'sets.svg',
            vehicles: 'vehicles.svg',
            clothes: 'clothes.svg',
            upgrades: 'upgrades.svg',
        },

        items: { cases: [] },
    },
    promoCode: null,
    search: null,
    sort: null,
    sortOptions: [],
    paymentTypes: [],
    chosenPayment: null,
    password: null,
    sets: [],
    boughtItemId: null,
};

const cefReducers = {
    /**
     * Отправляем айди предмета для покупки
     * @param state хранилище состояний
     * @param action.payload айди
     */
    sendItemForBuy: (state: TState, action: PayloadAction<TState['buyItem']>) => {
        state.buyItem = action.payload;
    },
    /**
     * Отправляем промокод введенный юзером
     * @param state хранилище состояний
     * @param action.payload промокод
     */
    sendPromoCode: (state: TState, action: PayloadAction<TState['promoCode']>) => {
        state.promoCode = action.payload;
    },

    sendBuyDonationItem: (state: TState, action: PayloadAction<number>) => {
        state.boughtItemId = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, ['lastChance', 'itemsPagesRouterConfig', 'sets']);

const DonationShopSlice = createSlice({
    name: 'DonationShop',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default DonationShopSlice;

type DonationShopActions = Omit<typeof DonationShopSlice.actions, keyof typeof localReducers>;
type DonationShopAction = ActionsToMap<DonationShopActions>;
type DonationShopSelectors = typeof DonationShopSlice.selectors;
type DonationShopSelector = SelectorsToMap<
    DonationShopSelectors,
    (typeof DonationShopSlice)['name']
>;

export type { DonationShopAction, DonationShopSelector };
