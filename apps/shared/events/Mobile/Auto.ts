import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TMobileAutoCar,
    TMobileAutoCarPreview,
    TMobileAutoCategory,
} from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    autoList: TMobileAutoCarPreview[];
    category: TMobileAutoCategory;
    chosenAuto: TMobileAutoCar | null;
    chosenAutoId: string;
    calledCarId: string;
};

const initialState: TState = {
    autoList: [],
    category: 'all',
    chosenAuto: null,
    chosenAutoId: '1',
    calledCarId: '1',
};

const localReducers = {};

const cefReducers = {
    /**
     * Ивент для перехода к выбранному автомобилю, получает айди машины, устанавливает state.chosenAuto
     * @param state хранилище состояний
     * @param action.payload айди авто
     */
    openCar: (state: TState, action: PayloadAction<TState['chosenAutoId']>) => {
        state.chosenAutoId = action.payload;
    },

    /**
     * Ивент для вызова автомобиля, получает айди машины, у chosenAuto флаг isCalled true
     * @param state хранилище состояний
     * @param action.payload айди авто
     */
    callCar: (state: TState, action: PayloadAction<TState['chosenAutoId']>) => {
        state.calledCarId = action.payload;
    },

    /**
     * Ивент для перехода к выбранной категории, устанавливает autoList отфильтрованными по категории значениями
     * @param state хранилище состояний
     * @param action.payload имя категории
     */
    setCategory: (state: TState, action: PayloadAction<TState['category']>) => {
        state.category = action.payload;
    },
};

const selectors = getSelectors(initialState, ['autoList', 'category', 'chosenAuto', 'calledCarId']);

const AutoSlice = createSlice({
    name: 'MobileAuto',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default AutoSlice;

type AutoActions = Omit<typeof AutoSlice.actions, keyof typeof localReducers>;
type MobileAutoAction = ActionsToMap<AutoActions>;
type AutoSelectors = typeof AutoSlice.selectors;
type MobileAutoSelector = SelectorsToMap<AutoSelectors, (typeof AutoSlice)['name']>;

export type { MobileAutoAction, MobileAutoSelector };
