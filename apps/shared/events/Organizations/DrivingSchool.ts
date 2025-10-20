import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { IQuestion, ITasks } from '../../types/Organizations';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';
import { getSelectors } from '../../utils/functions/utils';

export type TState = {
  time: number;
  currentTask: IQuestion | null
  answer: string | null,
  result: {
    isPassed: boolean,
    reason?: string
  } | null
  tasks: ITasks[]
  timeIsOver: boolean
  close: boolean | null
  submitSecondTry: boolean | null
}


const initialState: TState = {
  time: 0,
  answer: null,
  result: null,
  currentTask: null,
  tasks: [],
  timeIsOver: false,
  close: null,
  submitSecondTry: null
};


const cefReducers = {

  /**
  * Отправить ответ
  * @param state хранилище состояний
  * @param action.payload ответ
  */
  sendAnswer(state: TState, action: PayloadAction<TState['answer']>) {
    state.answer = action.payload
  },

  /**
  * Время закончилось
  * @param state хранилище состояний
  * @param action.payload 
  */
  sendTimeIsOver(state: TState, action: PayloadAction<TState['timeIsOver']>) {
    state.timeIsOver = action.payload
  },

  /**
  * Закрыть школу
  * @param state хранилище состояний
  * @param action.payload тру фолс флаг
  */
  sendClose(state: TState, action: PayloadAction<TState['close']>) {
    state.close = action.payload
  },

  /**
  * Закрыть школу
  * @param state хранилище состояний
  * @param action.payload тру фолс флаг
  */
  sendSubmitSecondTry(state: TState, action: PayloadAction<TState['submitSecondTry']>) {
    state.submitSecondTry = action.payload
  }
};

const selectors = getSelectors(initialState, [
  'time',
  'tasks',
  'currentTask',
  'result'
]);

const DrivingSchool = createSlice({
  name: 'DrivingSchool',
  initialState,
  reducers: {
    ...selectors,
    ...cefReducers
  },
  selectors: selectors,
});

export default DrivingSchool;

type DrivingSchoolActions = typeof DrivingSchool.actions;
type DrivingSchoolAction = ActionsToMap<DrivingSchoolActions>;
type DrivingSchoolSelectors = typeof DrivingSchool.selectors;
type DrivingSchoolSelector = SelectorsToMap<DrivingSchoolSelectors, (typeof DrivingSchool)['name']>;

export type { DrivingSchoolAction, DrivingSchoolSelector };

