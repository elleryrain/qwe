/**
 * @inheritDoc
 */

import AutoSlice, { type MobileAutoAction, type MobileAutoSelector } from './Auto';
import type { MobileBankAction, MobileBankSelector } from './Bank';
import BankSlice from './Bank';
import type { MobileCallAction, MobileCallSelector } from './Call';
import CallSlice from './Call';
import type { MobileGlobalAction, MobileGlobalSelector } from './Global';
import GlobalSlice from './Global';
import type { MobileMessagesAction, MobileMessagesSelector } from './Messages';
import MessagesSlice from './Messages';
import type { MobileNavigatorAction, MobileNavigatorSelector } from './Navigator';
import NavigatorSlice from './Navigator';
import SettingsSlice, { type MobileSettingsAction, type MobileSettingsSelector } from './Settings';
import type { MobileSimCardAction } from './SimCard';
import SimCardSlice, { type MobileSimCardSelector } from './SimCard';
import type { MobileWorkAction, MobileWorkSelector } from './Work';
import WorkSlice from './Work';

const mobileReducers = {
    [GlobalSlice.name]: GlobalSlice.reducer,
    [CallSlice.name]: CallSlice.reducer,
    [BankSlice.name]: BankSlice.reducer,
    [MessagesSlice.name]: MessagesSlice.reducer,
    [NavigatorSlice.name]: NavigatorSlice.reducer,
    [WorkSlice.name]: WorkSlice.reducer,
    [SettingsSlice.name]: SettingsSlice.reducer,
    [SimCardSlice.name]: SimCardSlice.reducer,
    [AutoSlice.name]: AutoSlice.reducer,
};

const mobileActions = {
    [GlobalSlice.name]: GlobalSlice.actions,
    [CallSlice.name]: CallSlice.actions,
    [BankSlice.name]: BankSlice.actions,
    [MessagesSlice.name]: MessagesSlice.actions,
    [NavigatorSlice.name]: NavigatorSlice.actions,
    [WorkSlice.name]: WorkSlice.actions,
    [SettingsSlice.name]: SettingsSlice.actions,
    [SimCardSlice.name]: SimCardSlice.actions,
    [AutoSlice.name]: AutoSlice.actions,
};

type mobileEmit = Omit<
    MobileGlobalAction &
        MobileCallAction &
        MobileBankAction &
        MobileMessagesAction &
        MobileSettingsAction &
        MobileWorkAction &
        MobileNavigatorAction &
        MobileSimCardAction &
        MobileAutoAction,
    keyof mobileOn
>;

type mobileOn = MobileGlobalSelector &
    MobileCallSelector &
    MobileBankSelector &
    MobileMessagesSelector &
    MobileNavigatorSelector &
    MobileWorkSelector &
    MobileSettingsSelector &
    MobileSimCardSelector &
    MobileAutoSelector;

export { mobileActions, mobileReducers, type mobileEmit, type mobileOn };
