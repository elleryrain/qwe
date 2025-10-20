import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    TAuthPageType,
    TLoginData,
    TNewPwdData,
    TPromoCodeData,
    TPwdResetConfirmData,
    TPwdResetData,
    TRegConfirmData,
    TRegData,
} from '../../../shared/types/Auth';
import type { TErrorMessage } from '../../../shared/types/ErrorMessage';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

const initialLoginData: TLoginData = {
    email: '',
    password: '',
};

const initialRegData: TRegData = {
    email: '',
    password: '',
    confirmPassword: '',
};

const initialRegConfirmData: TRegConfirmData = {
    activationCode: '',
};

const initialPromoCodeData: TPromoCodeData = {
    promoCode: '',
};

const initialPwdResetData: TPwdResetData = {
    email: '',
};

const initialPwdResetConfirmData: TPwdResetConfirmData = {
    email: '',
    activationCode: '',
};

const initialNewPwdData: TNewPwdData = {
    password: '',
    confirmPassword: ''
};

const initialErrors: TErrorMessage[] = [];

const initialForm = '' as TAuthPageType;

const initialState = {
    currentForm: initialForm,
    errors: initialErrors,
    loginData: initialLoginData,
    regData: initialRegData,
    regConfirmData: initialRegConfirmData,
    promoCodeData: initialPromoCodeData,
    pwdResetData: initialPwdResetData,
    pwdResetConfirmData: initialPwdResetConfirmData,
    newPwdData: initialNewPwdData,
    resend: false,
    supportLink: '',
};

const selectors = getSelectors(initialState, ['errors', 'supportLink']);

const cefReducers = {
    login: (state: typeof initialState, action: PayloadAction<TLoginData>) => {
        state.loginData = action.payload;
    },
    registration: (state: typeof initialState, action: PayloadAction<TRegData>) => {
        state.regData = action.payload;
    },
    registrationConfirm: (state: typeof initialState, action: PayloadAction<TRegConfirmData>) => {
        state.regConfirmData = action.payload;
    },
    pormocodeActivation: (state: typeof initialState, action: PayloadAction<TPromoCodeData>) => {
        state.promoCodeData = action.payload;
    },
    pwdReset: (state: typeof initialState, action: PayloadAction<TPwdResetData>) => {
        state.pwdResetData = action.payload;
    },
    resetEmailCode: () => {
    },
    returnBack: () => {
    },
    pwdResetConfirm: (state: typeof initialState, action: PayloadAction<TPwdResetConfirmData>) => {
        state.pwdResetConfirmData = action.payload;
    },

    newPwdConfirm: (state: typeof initialState, action: PayloadAction<TNewPwdData>) => {
        state.newPwdData = action.payload;
    },
};
const localReducers = {
    cleanAuthState: () => {
        return { ...initialState };
    },
};

const AuthSlice = createSlice({
    name: 'Auth',
    initialState: initialState,
    reducers: {
        ...cefReducers,
        ...selectors,
        ...localReducers,
    },
    selectors: selectors,
});

export default AuthSlice;

type AuthActions = Omit<typeof AuthSlice.actions, keyof typeof localReducers>;
type AuthAction = ActionsToMap<AuthActions>;
type AuthSelectors = typeof AuthSlice.selectors;
type AuthSelector = SelectorsToMap<AuthSelectors, (typeof AuthSlice)['name']>;

export type { AuthAction, AuthSelector };
