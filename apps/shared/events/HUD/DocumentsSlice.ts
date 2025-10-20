import { createSlice } from '@reduxjs/toolkit';
import { ECarsCategory } from '../../../shared/types/HUD';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    config: {
        name: string;
        surname: string;
        image: string;
        age?: number;
        rank?: string;
        sex: 'МУЖ.' | 'ЖЕН.';
        organization?: string;
        placeOfIssue?: string;
        personalNumber?: string;
        dateOfIssue?: string;
        familyStatus?: string;
        passportNumber?: number;
        carsCategories?: ECarsCategory[];
        vehicleModel?: string;
        countOfOwners?: number;
        totalDistance?: number;
        registerSign?: string;
        bodyColor?: string;
    } | null;
};

const initialState: TState = {
    config: {
        name: 'Elen',
        surname: 'Clif',
        age: 52,
        image: 'images/icons/documents/passport.svg',
        rank: 'Лейтенант',
        personalNumber: 'FE-323234',
        placeOfIssue: 'Г.МОСКВА',
        organization: 'Правительство',
        sex: 'МУЖ.',
        dateOfIssue: '2024-11-21T12:58:36.691Z',
        familyStatus: 'Холост',
        passportNumber: 3446343454,
        carsCategories: [
            ECarsCategory.CAR,
            ECarsCategory.MOTORCYCLE,
            ECarsCategory.TRUCK,
            ECarsCategory.BUS,
        ],
        vehicleModel: 'shoha',
        countOfOwners: 13,
        totalDistance: 22813,
        registerSign: 'aye228zhopa',
        bodyColor: '#FF0000',
    },
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TState)[]);

const DocumentsSlice = createSlice({
    name: 'Documents',
    initialState,
    reducers: { ...selectors },
    selectors: selectors,
});

export default DocumentsSlice;

type DocumentsActions = typeof DocumentsSlice.actions;
type DocumentsAction = ActionsToMap<DocumentsActions>;
type DocumentsSelectors = typeof DocumentsSlice.selectors;
type DocumentsSelector = SelectorsToMap<DocumentsSelectors, (typeof DocumentsSlice)['name']>;

export type { DocumentsAction, DocumentsSelector };
