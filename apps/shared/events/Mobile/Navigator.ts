import type { PayloadAction } from '@reduxjs/toolkit';

import { createSlice } from '@reduxjs/toolkit';
import type {
    TNavigatorCategory,
    TNavigatorDirection,
    TNavigatorPlace,
} from '../../../shared/types/Mobile';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    navigatorCategories: TNavigatorCategory[];
    chosenCategory: TState['navigatorCategories'][number]['title'] | null;
    placesByCategory: TNavigatorPlace | null;
    favoritePlaces: TNavigatorPlace[] | null;
    newPlace: TNavigatorPlace | null;
    navigatorDirection: TNavigatorDirection | null;
};

const initialState: TState = {
    navigatorCategories: [],
    placesByCategory: null,
    chosenCategory: null,
    favoritePlaces: null,
    newPlace: null,
    navigatorDirection: null,
};

const selectors = getSelectors(initialState, [
    'navigatorCategories',
    'favoritePlaces',
    'placesByCategory',
]);

const cefReducers = {
    /**
     * Ивент для перехода к выбранной категории, при получении имени категории передает отсортированные по категории места
     * @param state хранилище состояний
     * @param action.payload название категории
     */
    chooseCategory: (state: TState, action: PayloadAction<TState['chosenCategory']>) => {
        state.chosenCategory = action.payload;
    },
};

const localReducers = {};

const NavigatorSlice = createSlice({
    name: 'MobileNavigator',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default NavigatorSlice;

type NavigatorActions = Omit<typeof NavigatorSlice.actions, keyof typeof localReducers>;
type MobileNavigatorAction = ActionsToMap<NavigatorActions>;
type NavigatorSelectors = typeof NavigatorSlice.selectors;
type MobileNavigatorSelector = SelectorsToMap<NavigatorSelectors, (typeof NavigatorSlice)['name']>;

export type { MobileNavigatorAction, MobileNavigatorSelector };
