import { combineReducers, configureStore } from '@reduxjs/toolkit';
import type { PromiseActions, PromiseSelectors } from './Core/PromiseSlice';
import PromiseSlice from './Core/PromiseSlice';
import type { RouterAction, RouterSelector } from './Core/RouterSlice';
import RouterSlice from './Core/RouterSlice';
import type { RpcSelectors } from './Core/RpcSlice';
import RpcSlice from './Core/RpcSlice';
import type { dashboardEmit, dashboardOn } from './Dashboard';
import { dashboardActions, dashboardReducers } from './Dashboard';
import type { hudEmit, hudOn } from './HUD';
import { hudActions, hudReducers } from './HUD';
import type { mobileOn } from './Mobile';
import { mobileActions, mobileReducers, type mobileEmit } from './Mobile';
import type { organizationsEmit, organizationsOn } from './Organizations';
import { organizationsActions, organizationsReducers } from './Organizations';
import type { otherEmit, otherOn } from './Other';
import { otherActions, otherReducers } from './Other';
import type { tabletEmit, tabletOn } from './Tablet';
import { tabletActions, tabletReducers } from './Tablet';

/**
 * @inheritDoc
 */

const reducers = {
    [RouterSlice.name]: RouterSlice.reducer,
    [RpcSlice.name]: RpcSlice.reducer,
    [PromiseSlice.name]: PromiseSlice.reducer,
    ...dashboardReducers,
    ...hudReducers,
    ...mobileReducers,
    ...otherReducers,
    ...organizationsReducers,
    ...tabletReducers,
};

const actions = {
    [RouterSlice.name]: RouterSlice.actions,
    [RpcSlice.name]: RpcSlice.actions,
    [PromiseSlice.name]: PromiseSlice.actions,
    ...dashboardActions,
    ...hudActions,
    ...mobileActions,
    ...otherActions,
    ...organizationsActions,
    ...tabletActions,
};

const cefReducer = combineReducers(reducers);

const setupStore = () =>
    configureStore({
        reducer: cefReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: false,
            }),
    });

const cefStore = setupStore();

type RootState = ReturnType<typeof cefReducer>;
type AppStore = ReturnType<typeof setupStore>;
type AppDispatch = AppStore['dispatch'];

type CefState = ReturnType<typeof cefReducer>;

type FilteredSelector<K extends keyof onCefDispatch> = Record<
    K,
    onCefDispatch[K]['args'][0]['payload']
>;

type emitCefDispatch = RouterAction &
    dashboardEmit &
    hudEmit &
    mobileEmit &
    otherEmit &
    organizationsEmit &
    tabletEmit;

type onCefDispatch = RouterSelector &
    dashboardOn &
    hudOn &
    mobileOn &
    otherOn &
    organizationsOn &
    tabletOn;

type onRpc = RpcSelectors;
type onPromise = PromiseSelectors;
type cefPromise = PromiseActions;

export {
    actions,
    cefReducer,
    cefStore,
    reducers,
    setupStore,
    type AppDispatch,
    type AppStore,
    type cefPromise,
    type CefState,
    type emitCefDispatch,
    type FilteredSelector,
    type onCefDispatch,
    type onPromise,
    type onRpc,
    type RootState,
};
