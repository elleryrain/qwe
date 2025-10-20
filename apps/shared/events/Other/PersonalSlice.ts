import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    TCefRangeValue,
    TGen,
    TGenConfig,
    THint,
    TPedItemWithRoute,
    TPersonalRouteConfig,
    TSelectorVariant,
} from '../../types/Personal';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import type { SchemaTypes } from '../../utils/configs/personal';
import { getSelectors } from '../../utils/functions/utils';

export type TPersonalConfig = {
    routeConfig: TPersonalRouteConfig | null;
};

const personalConfig: TPersonalConfig = {
    routeConfig: null,
};

export type TGenState = {
    genConfig: TGenConfig;
    genIndex: TGenConfig['gen'];
    genCard: { emitId: TGen['emitId']; gen: TGenConfig['gen'] } | null;
    genSex: TGenConfig['sex'] | null;
    genSimilarity: TGenConfig['similarity'];
    genSkin: TGenConfig['skin'];
    genHint: THint | null;
};

const genState: TGenState = {
    genConfig: {
        gen: 0,
        card: [null, null],
        sex: 'male',
        similarity: 50,
        skin: 50,
    },
    genIndex: 0,
    genCard: null,
    genSex: null,
    genSimilarity: 0,
    genSkin: 0,
    genHint: null,
};

export type TBuilderState = {
    currentColor: string;
    currentListCard: TGen['emitId'];
    currentSelectorVariant: TSelectorVariant | null;
    currentNav: TPedItemWithRoute['route'];
    currentRangeVal: TCefRangeValue | null;
};

const builderState: TBuilderState = {
    currentColor: '',
    currentListCard: '',
    currentSelectorVariant: null,
    currentNav: '',
    currentRangeVal: null,
};

export type TRegisterState = {
    FirstName: string;
    LastName: string;
    Age: number;
    cefFirstName: string;
    cefLastName: string;
    submitter: {
        FirstName: TRegisterState['FirstName'];
        LastName: TRegisterState['LastName'];
        Age: TRegisterState['Age'];
    } | null;
};

const registerState: TRegisterState = {
    FirstName: '',
    LastName: '',
    Age: 0,
    cefFirstName: '',
    cefLastName: '',
    submitter: null,
};

export type TSelectorState = {
    genList: TGen[];
    errors: { type: SchemaTypes.BACK; text: string }[];
};

const selectorState: TSelectorState = {
    genList: [],
    errors: [],
};

export type TInitialState = TGenState &
    TSelectorState &
    TPersonalConfig &
    TRegisterState &
    TBuilderState;

const initialState: TInitialState = {
    ...genState,
    ...selectorState,
    ...personalConfig,
    ...registerState,
    ...builderState,
};

const selectors = getSelectors(initialState, ['genList', 'routeConfig', 'errors', 'genHint', 'genSex', 'genConfig']);

const cefReducers = {

    changeConfig: (state: TInitialState, action: PayloadAction<TGenState['genConfig']>) => {
        state.genConfig = action.payload;
    },

    /**
     * Отправка изменения индекса гена
     * @param state хранилище состояний
     * @param action.payload индекс гена
     */

    changeGen: (state: TInitialState, action: PayloadAction<TGenState['genIndex']>) => {
        state.genIndex = action.payload;
    },

    /**
     * Отправка изменения карточки гена
     * @param state хранилище состояний
     * @param action.payload объект из emitId и индекса гена
     */

    changeGenCard: (
        state: TInitialState,
        action: PayloadAction<NonNullable<TGenState['genCard']>>,
    ) => {
        state.genCard = action.payload;
    },

    /**
     * Отправка изменения пола персонажа
     * @param state хранилище состояний
     * @param action.payload пол персонажа
     */

    changeSex: (state: TInitialState, action: PayloadAction<NonNullable<TGenState['genSex']>>) => {
        state.genSex = action.payload;
    },

    /**
     * Отправка изменения схожести персонажа
     * @param state хранилище состояний
     * @param action.payload схожесть персонажа
     */

    changeSimilarity: (state: TInitialState, action: PayloadAction<TGenState['genSimilarity']>) => {
        state.genSimilarity = action.payload;
    },

    /**
     * Отправка изменения слайдера кожи
     * @param state хранилище состояний
     * @param action.payload значения слайдера кожи
     */

    changeSkin: (state: TInitialState, action: PayloadAction<TGenState['genSkin']>) => {
        state.genSkin = action.payload;
    },

    /**
     * Отправка изменения имени пользователя
     * @param state хранилище состояний
     * @param action.payload имя пользователя
     */

    changeFirstName: (
        state: TInitialState,
        action: PayloadAction<TRegisterState['cefFirstName']>,
    ) => {
        state.cefFirstName = action.payload;
    },

    /**
     * Отправка изменения фамилии пользователя
     * @param state хранилище состояний
     * @param action.payload фамилии пользователя
     */

    changeLastName: (
        state: TInitialState,
        action: PayloadAction<TRegisterState['cefLastName']>,
    ) => {
        state.cefLastName = action.payload;
    },

    /**
     * Отправка изменения данных о пользователе
     * @param state хранилище состояний
     * @param action.payload данные о пользователе
     */

    submitPlayer: (
        state: TInitialState,
        action: PayloadAction<NonNullable<TRegisterState['submitter']>>,
    ) => {
        state.submitter = action.payload;
    },

    /**
     * Отправка изменения данных о текущем цвете
     * @param state хранилище состояний
     * @param action.payload данные о текущем цвете
     */

    currentColor: (state: TInitialState, action: PayloadAction<TBuilderState['currentColor']>) => {
        state.currentColor = action.payload;
    },

    /**
     * Отправка изменения данных о текущей карточке
     * @param state хранилище состояний
     * @param action.payload данные о текущей карточке
     */

    currentListCard: (
        state: TInitialState,
        action: PayloadAction<TBuilderState['currentListCard']>,
    ) => {
        state.currentListCard = action.payload;
    },

    /**
     * Отправка изменения данных о текущем варианте селектора
     * @param state хранилище состояний
     * @param action.payload данные о текущем варианте селектора
     */

    currentSelectorVariant: (
        state: TInitialState,
        action: PayloadAction<NonNullable<TBuilderState['currentSelectorVariant']>>,
    ) => {
        state.currentSelectorVariant = action.payload;
    },

    /**
     * Отправка изменения данных о текущей навигации
     * @param state хранилище состояний
     * @param action.payload данные о текущей навигации
     */

    currentNav: (state: TInitialState, action: PayloadAction<TBuilderState['currentNav']>) => {
        state.currentNav = action.payload;
    },

    /**
     * Отправка изменения данных о текущем значении слайдер
     * @param state хранилище состояний
     * @param action.payload данные о текущем значении слайдер
     */

    currentRangeVal: (
        state: TInitialState,
        action: PayloadAction<NonNullable<TBuilderState['currentRangeVal']>>,
    ) => {
        state.currentRangeVal = action.payload;
    },
};

const localReducers = {
    changeGenLocale: (state: TInitialState, action: PayloadAction<TGenConfig['gen']>) => {
        state.genConfig = { ...state.genConfig, gen: action.payload };
    },

    changeGenCardItem: (
        state: TInitialState,
        action: PayloadAction<TGenConfig['card'][number]>,
    ) => {
        state.genConfig.card[state.genConfig.gen] = action.payload;
    },

    changeInitial: (state: TInitialState) => {
        state.genConfig.card = [state.genList[0], state.genList[0]];
    },

    changeLocaleSex: (state: TInitialState, action: PayloadAction<TGenConfig['sex']>) => {
        state.genConfig = { ...state.genConfig, sex: action.payload };
    },

    changeLocaleSimilarity: (
        state: TInitialState,
        action: PayloadAction<TGenConfig['similarity']>,
    ) => {
        state.genConfig = { ...state.genConfig, similarity: action.payload };
    },

    changeLocaleSkin: (state: TInitialState, action: PayloadAction<TGenConfig['skin']>) => {
        state.genConfig = { ...state.genConfig, skin: action.payload };
    },

    changeLocalFirstName: (
        state: TInitialState,
        action: PayloadAction<TRegisterState['FirstName']>,
    ) => {
        state.FirstName = action.payload;
    },

    changeLocalLastName: (
        state: TInitialState,
        action: PayloadAction<TRegisterState['LastName']>,
    ) => {
        state.LastName = action.payload;
    },

    changeAge: (state: TInitialState, action: PayloadAction<TRegisterState['Age']>) => {
        state.Age = action.payload;
    },
};

const PersonalSlice = createSlice({
    name: 'Personal',
    initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
        ...localReducers,
    },
    selectors: selectors,
});

export default PersonalSlice;

type PersonalActions = Omit<typeof PersonalSlice.actions, keyof typeof localReducers>;
type PersonalAction = ActionsToMap<PersonalActions>;
type PersonalSelectors = typeof PersonalSlice.selectors;
type PersonalSelector = SelectorsToMap<PersonalSelectors, (typeof PersonalSlice)['name']>;

export type { PersonalAction, PersonalSelector };
