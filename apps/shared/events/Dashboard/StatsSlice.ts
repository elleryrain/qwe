import { createSlice } from '@reduxjs/toolkit';
import type { TCar, TCharSkill, TCommonInfo, TLicense, TWorkingSkill } from '../../../shared/types/Stats';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    family: string;
    workingSkills: TWorkingSkill[];
    charSkills: TCharSkill[];
    cars: TCar[];
    commonInfo: TCommonInfo[];
    licenses: TLicense[];
};

const initialState: TState = {
    family: '',
    workingSkills: [],
    charSkills: [],
    cars: [],
    commonInfo: [],
    licenses: [],
};

const cefReducers = {};

const localReducers = {};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const StatsSlice = createSlice({
    name: 'Stats',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default StatsSlice;

type StatsActions = Omit<typeof StatsSlice.actions, keyof typeof localReducers>;
type StatsAction = ActionsToMap<StatsActions>;
type StatsSelectors = typeof StatsSlice.selectors;
type StatsSelector = SelectorsToMap<StatsSelectors, (typeof StatsSlice)['name']>;

export type { StatsAction, StatsSelector };
