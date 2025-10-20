import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TQuickAction } from '../../../shared/types/QuickAction';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
	isOpened: boolean
	actions: TQuickAction[]
	chosenActionId: TQuickAction['emitId'] | null
	firstLvlActiveAction: TQuickAction | null
};

const initialState: TState = {
	isOpened: false,
	actions: [],
	chosenActionId: null,
	firstLvlActiveAction: null
};

const cefReducers = {
	/**
	 * Отправляет айдишку выбранного экшна
	 * @param state хранилище состояний
	 * @param action.payload айди экшна
	 */
	sendChosenActionId: (state: TState, action: PayloadAction<TState['chosenActionId']>) => {
		state.chosenActionId = action.payload;
	},
}

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const QuickActionsSlice = createSlice({
	name: 'QuickActions',
	initialState,
	reducers: { ...selectors, ...cefReducers },
	selectors: selectors,
});

export default QuickActionsSlice;

type QuickActionsActions = typeof QuickActionsSlice.actions;
type QuickActionsAction = ActionsToMap<QuickActionsActions>;
type QuickActionsSelectors = typeof QuickActionsSlice.selectors;
type QuickActionsSelector = SelectorsToMap<QuickActionsSelectors, (typeof QuickActionsSlice)['name']>;

export type { QuickActionsAction, QuickActionsSelector };
