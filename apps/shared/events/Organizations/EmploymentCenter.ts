import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TEmployment } from '../../../shared/types/Organizations';
import { WorkNames } from '../../../shared/types/Organizations';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
  currentWorkPage: WorkNames
  employmentDetails: TEmployment[];
  isWorkAssigned: {
    workEmitId: TEmployment['emitId'];
    isAssigned: boolean;
  } | null
}


const initialState: TState = {
  currentWorkPage: WorkNames.BUS_DRIVER,
  employmentDetails: [],
  isWorkAssigned: null
};

const cefReducers = {
    /**
     * Меняем текущую работу
     * @param state хранилище состояний
     * @param action.payload состояние другого лейблаы
     */

    changeCurrentWork(state: TState, action: PayloadAction<WorkNames>) {
        state.currentWorkPage = action.payload;
    },

    /**
     * Меняем текущую работу
     * @param state хранилище состояний
     * @param action.payload состояние другого лейблаы
     */

    changeWorkStatus(state: TState, action: PayloadAction<TState['isWorkAssigned']>) {
        state.isWorkAssigned = action.payload;
    },
};

const selectors = getSelectors(initialState, [
  'currentWorkPage',
  'employmentDetails',
]);

const EmploymentCenter = createSlice({
    name: 'EmploymentCenter',
    initialState,
    reducers: {
        ...selectors,
        ...cefReducers,
    },
    selectors: selectors,
});

export default EmploymentCenter;

type EmploymentCenterActions = typeof EmploymentCenter.actions;
type EmploymentCenterAction = ActionsToMap<EmploymentCenterActions>;
type EmploymentCenterSelectors = typeof EmploymentCenter.selectors;
type EmploymentCenterSelector = SelectorsToMap<
    EmploymentCenterSelectors,
    (typeof EmploymentCenter)['name']
>;

export type { EmploymentCenterAction, EmploymentCenterSelector };
