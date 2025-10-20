import { createSlice } from '@reduxjs/toolkit';
import type { TIndicator } from '../../../shared/types/HUD';
import { Engine, HeadLight, Oil, TurnSignal } from '../../../shared/types/Speedometer';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    currentValue: number;
    rpm: number;
    accident: boolean;
    distance: number;
    lock: boolean;
    seatBelt: boolean;
    headlight: HeadLight;
    speedLock: boolean;
    engine: Engine;
    turnSignal: TurnSignal;
    petrol: TIndicator;
    shift: string;
    oil: Oil;
};

const initialState: TState = {
    currentValue: 0,
    rpm: 0,
    distance: 0,
    lock: false,
    speedLock: false,
    accident: false,
    headlight: HeadLight.DISABLED,
    engine: Engine.ELECTRO_DISABLED,
    seatBelt: false,
    turnSignal: TurnSignal.DISABLED,
    petrol: {
        max: 0,
        current: 0,
    },
    shift: 'P',
    oil: Oil.DISABLED,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const SpeedometerSlice = createSlice({
    name: 'Speedometer',
    initialState,
    reducers: { ...selectors },
    selectors: selectors,
});

export default SpeedometerSlice;

type SpeedometerActions = typeof SpeedometerSlice.actions;
type SpeedometerAction = ActionsToMap<SpeedometerActions>;
type SpeedometerSelectors = typeof SpeedometerSlice.selectors;
type SpeedometerSelector = SelectorsToMap<SpeedometerSelectors, (typeof SpeedometerSlice)['name']>;

export type { SpeedometerAction, SpeedometerSelector };
