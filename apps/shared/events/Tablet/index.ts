/**
 * @inheritDoc
 */

import type { TabletFractionsAction, TabletFractionsSelector } from './Fractions';
import TabletFractionsSlice from './Fractions';
import type { TabletGlobalAction, TabletGlobalSelector } from './Global';
import TabletGlobalSlice from './Global';

const tabletReducers = {
    [TabletGlobalSlice.name]: TabletGlobalSlice.reducer,
    [TabletFractionsSlice.name]: TabletFractionsSlice.reducer,
};

const tabletActions = {
    [TabletGlobalSlice.name]: TabletGlobalSlice.actions,
    [TabletFractionsSlice.name]: TabletFractionsSlice.actions,
};

type tabletEmit = Omit<TabletGlobalAction & TabletFractionsAction, keyof tabletOn>;

type tabletOn = TabletGlobalSelector & TabletFractionsSelector;

export { tabletActions, tabletReducers, type tabletEmit, type tabletOn };
