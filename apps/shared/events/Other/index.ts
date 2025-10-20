import type { AdminAction, AdminSelector } from './Admin';
import AdminSlice from './Admin';
import AuthSlice, { type AuthAction, type AuthSelector } from './AuthSlice';
import type { AutoShopAction, AutoShopSelector } from './AutoShop';
import AutoShopSlice from './AutoShop';
import type { BusinessAction, BusinessSelector } from './Business';
import BusinessSlice from './Business';
import type { GlobalAction, GlobalSelector } from './GlobalSlice';
import GlobalSlice from './GlobalSlice';
import NotificationsSlice from './Notifications';
import type { NotificationsAction, NotificationsSelector } from './Notifications';
import type { PersonalAction, PersonalSelector } from './PersonalSlice';
import PersonalSlice from './PersonalSlice';
import type { ShopAction, ShopSelector } from './Shop';
import ShopSlice from './Shop';
import type { SpawnScreenAction, SpawnScreenSelector } from './SpawnScreenSlice';
import SpawnScreenSlice from './SpawnScreenSlice';
import type { UserDecisionModalAction, UserDecisionModalSelector } from './UserDecisionModalSlice';
import UserDecisionModalSlice from './UserDecisionModalSlice';

const otherReducers = {
    [AuthSlice.name]: AuthSlice.reducer,
    [GlobalSlice.name]: GlobalSlice.reducer,
    [PersonalSlice.name]: PersonalSlice.reducer,
    [ShopSlice.name]: ShopSlice.reducer,
    [UserDecisionModalSlice.name]: UserDecisionModalSlice.reducer,
    [SpawnScreenSlice.name]: SpawnScreenSlice.reducer,
    [AutoShopSlice.name]: AutoShopSlice.reducer,
    [BusinessSlice.name]: BusinessSlice.reducer,
    [AdminSlice.name]: AdminSlice.reducer,
    [NotificationsSlice.name]: NotificationsSlice.reducer,
};

const otherActions = {
    [AuthSlice.name]: AuthSlice.actions,
    [GlobalSlice.name]: GlobalSlice.actions,
    [PersonalSlice.name]: PersonalSlice.actions,
    [ShopSlice.name]: ShopSlice.actions,
    [UserDecisionModalSlice.name]: UserDecisionModalSlice.actions,
    [AutoShopSlice.name]: AutoShopSlice.actions,
    [SpawnScreenSlice.name]: SpawnScreenSlice.actions,
    [BusinessSlice.name]: BusinessSlice.actions,
    [AdminSlice.name]: AdminSlice.actions,
    [NotificationsSlice.name]: NotificationsSlice.actions,
};

type otherEmit = AuthAction &
    GlobalAction &
    PersonalAction &
    ShopAction &
    SpawnScreenAction &
    AutoShopAction &
    BusinessAction &
    UserDecisionModalAction &
    NotificationsAction &
    AdminAction;

type otherOn = AuthSelector &
    GlobalSelector &
    PersonalSelector &
    ShopSelector &
    SpawnScreenSelector &
    AutoShopSelector &
    BusinessSelector &
    UserDecisionModalSelector &
    NotificationsSelector &
    AdminSelector;

export { otherActions, otherReducers, type otherEmit, type otherOn };
