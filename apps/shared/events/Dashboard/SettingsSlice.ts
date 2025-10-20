import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { TErrorMessage } from '../../../shared/types/ErrorMessage';
import { getSelectors } from '../../../shared/utils/functions/utils';
import type {
    IAimSettings,
    TAimSettingsElement,
    TCommonPagesRouterConfig,
    TKeyboardSettingsElement,
    TSecurityFormConfig,
    TSecurityFormData,
    TSecuritySettingsElement
} from '../../types/Settings';
import type { ActionsToMap, SelectorsToMap } from '../../utils/cef/cef';



type TState = {
    routerConfig: TCommonPagesRouterConfig | null;
    securitySettingsElements: TSecuritySettingsElement[];
    securityFormConfig: TSecurityFormConfig | null;
    securityFormData: TSecurityFormData | null | false;
    securityFormErrors: TErrorMessage[];
    keyboardSettingsElements: Record<string, TKeyboardSettingsElement[]> | null;
    aimSettingsElements: TAimSettingsElement[];
    aimImages: string[];
    aimSettings: IAimSettings;
    changeSetting: {
        value: string | number | boolean;
        emitId: string;
    } | null;
};

const initialState: TState = {
    routerConfig: null,
    securitySettingsElements: [],
    keyboardSettingsElements: null,
    aimSettingsElements: [],
    securityFormConfig: null,
    securityFormData: null,
    securityFormErrors: [],
    aimImages: [],
    aimSettings: {
        centerSize: 0,
        distanceFromCenter: 0,
        lineLength: 0,
        lineThickness: 0,
        incline: 0,
        hoverColor: '',
        borderThickness: 0,
        cursorColor: '',
        opacity: 0,
    },
    changeSetting: null,
};

const localReducers = {
    /**
     * Изменение настроек прицела
     * @param state хранилище состояний
     * @param payload объект, полученный из кода
     */
    changeLocalAimSettings: (state: TState, action: PayloadAction<Partial<IAimSettings>>) => {
        state.aimSettings = { ...state.aimSettings, ...action.payload };
    },
};

const cefReducers = {
    /**
     * Изменить настройки прицела с помощью готового кода
     * @param state хранилище состояний
     * @param payload объект, полученный из кода
     */
    changeAimSettings: (
        state: TState,
        action: PayloadAction<NonNullable<TState['aimSettings']>>,
    ) => {
        state.aimSettings = action.payload;
    },

    /**
     * Изменить настройки
     * @param state хранилище состояний
     * @param payload объект, полученный из кода
     */
    changeSetting: (state: TState, action: PayloadAction<NonNullable<TState['changeSetting']>>) => {
        state.changeSetting = action.payload;
    },

    /**
     * Отправить данные формы
     * @param state хранилище состояний
     * @param payload объект с датой формы или фолс, если форма отклонена
     */
    sendSecurityForm: (state: TState, action: PayloadAction<NonNullable<TState['securityFormData']>>) => {
        state.securityFormData = action.payload;
    },
};

const selectors = getSelectors(initialState, [
    'securitySettingsElements',
    'aimSettingsElements',
    'keyboardSettingsElements',
    'aimSettings',
    'routerConfig',
    'aimImages',
    'securityFormConfig',
    'securityFormErrors'
]);

const SettingsSlice = createSlice({
    name: 'Settings',
    initialState,
    reducers: {
        ...selectors,
        ...localReducers,
        ...cefReducers,
    },
    selectors: selectors,
});

export default SettingsSlice;

type SettingsActions = Omit<typeof SettingsSlice.actions, keyof typeof localReducers>;
type SettingsAction = ActionsToMap<SettingsActions>;
type SettingsSelectors = typeof SettingsSlice.selectors;
type SettingsSelector = SelectorsToMap<SettingsSelectors, (typeof SettingsSlice)['name']>;

export type { SettingsAction, SettingsSelector };
