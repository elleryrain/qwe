import { createSlice } from '@reduxjs/toolkit';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { AdminRoute } from '../../../shared/utils/configs/admin';
import { AutoShopRoute } from '../../../shared/utils/configs/autoShop';
import { BusinessProductsRoute, BusinessRoute } from '../../../shared/utils/configs/business';
import {
    DashboardRoute,
    DashboardSettingsRoute,
    DashboardShopRoute,
} from '../../../shared/utils/configs/dashboard';
import {
    MobileAutoRoute,
    MobileBankRoute,
    MobileCallRoute,
    MobileMessagesRoute,
    MobileNavigatorRoute,
    MobileRoute,
    MobileSettingsRoute,
    MobileSimCardRoute,
    MobileWorkRoute,
} from '../../../shared/utils/configs/mobile';
import {
    BankRoute,
    DrivingSchoolRoute,
    GasStationRoute,
    VehicleRentRoute,
} from '../../../shared/utils/configs/organizations';
import { PersonalRoute } from '../../../shared/utils/configs/personal';
import { TabletFractionsRoute, TabletRoute } from '../../../shared/utils/configs/tablet';
import { getSelectors } from '../../../shared/utils/functions/utils';
import { ShopRoute } from '../../utils/configs/shop';

export enum AppRouteKey {
    // AUTH = 'auth',
    HUD = 'hud',
    NOT_FOUND = 'notFound',
    DASHBOARD = 'dashboard',
    PERSONAL = 'personal',
    SHOP = 'shop',
    AUTO_SHOP = 'auto-shop',
    SPAWN = 'spawn',
    BUSINESS = 'business',
    ADMIN = 'admin',
}

type TInitialState = {
    newLocation: AppRouteKey;

    dashboardLocation: DashboardRoute;
    dashboardShopLocation: DashboardShopRoute | string;

    personalLocation: PersonalRoute | string;
    mobileLocation: MobileRoute;
    mobileCallLocation: MobileCallRoute;
    mobileBankLocation: MobileBankRoute;
    mobileMessagesLocation: MobileMessagesRoute;
    mobileNavigatorLocation: MobileNavigatorRoute;
    mobileWorkLocation: MobileWorkRoute;
    mobileSettingsLocation: MobileSettingsRoute;
    mobileSimCardLocation: MobileSimCardRoute;
    mobileAutoLocation: MobileAutoRoute;
    dashboardSettingsLocation: DashboardSettingsRoute | string;
    gasStationLocation: GasStationRoute;
    bankLocation: BankRoute;
    shopLocation: ShopRoute;
    shopNavigationLocation: string;
    autoShopLocation: AutoShopRoute;
    vehicleRentLocation: VehicleRentRoute;
    drivingSchoolLocation: DrivingSchoolRoute;
    adminLocation: AdminRoute;
    businessLocation: BusinessRoute;
    businessProductsLocation: BusinessProductsRoute;
    tabletLocation: TabletRoute;
    tabletFractionsLocation: TabletFractionsRoute;
};

const initialState: TInitialState = {
    newLocation: AppRouteKey.PERSONAL,
    dashboardLocation: DashboardRoute.STATS,
    dashboardShopLocation: DashboardShopRoute.MAIN,
    personalLocation: PersonalRoute.GEN,
    mobileLocation: MobileRoute.LOCK_SCREEN,
    mobileCallLocation: MobileCallRoute.KEYBOARD,
    mobileBankLocation: MobileBankRoute.HOME,
    mobileMessagesLocation: MobileMessagesRoute.HOME,
    mobileNavigatorLocation: MobileNavigatorRoute.CATEGORIES,
    mobileWorkLocation: MobileWorkRoute.HELLO,
    mobileSettingsLocation: MobileSettingsRoute.MAIN,
    mobileSimCardLocation: MobileSimCardRoute.MAIN,
    mobileAutoLocation: MobileAutoRoute.MAIN,
    dashboardSettingsLocation: DashboardSettingsRoute.AIM,
    gasStationLocation: GasStationRoute.SHOP,
    bankLocation: BankRoute.INITIAL_PAGE,
    shopLocation: ShopRoute.STORE,
    shopNavigationLocation: '',
    autoShopLocation: AutoShopRoute.STORE,
    vehicleRentLocation: VehicleRentRoute.VEHICLE_PICKER,
    drivingSchoolLocation: DrivingSchoolRoute.TEST,
    adminLocation: AdminRoute.REPORT,
    businessLocation: BusinessRoute.MAIN,
    businessProductsLocation: BusinessProductsRoute.LIST,
    tabletLocation: TabletRoute.FRACTIONS,
    tabletFractionsLocation: TabletFractionsRoute.WAREHOUSE,
};

const selectors = getSelectors(initialState, Object.keys(initialState) as (keyof TInitialState)[]);

const RouterSlice = createSlice({
    name: 'Router',
    initialState: initialState,
    reducers: selectors,
    selectors,
});

export default RouterSlice;

type RouterActions = typeof RouterSlice.actions;
type RouterAction = ActionsToMap<RouterActions>;
type RouterSelectors = typeof RouterSlice.selectors;
type RouterSelector = SelectorsToMap<RouterSelectors, (typeof RouterSlice)['name']>;

export type { RouterAction, RouterSelector };
