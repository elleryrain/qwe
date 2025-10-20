import type { DocumentsAction, DocumentsSelector } from './DocumentsSlice';
import DocumentsSlice from './DocumentsSlice';
import type { HudAction, HudSelector } from './HudSlice';
import HudSlice from './HudSlice';
import type { HudInventoryAction, HudInventorySelector } from './Inventory';
import HudInventory from './Inventory';
import type { LicensePlateAction, LicensePlateSelector } from './LicensePlateSlice';
import LicensePlateSlice from './LicensePlateSlice';
import type { MiniGameAction, MiniGameSelector } from './MiniGameSlice';
import MiniGameSlice from './MiniGameSlice';
import PlayerAnimationsSlice, {
    type PlayerAnimationsAction,
    type PlayerAnimationsSelector,
} from './PlayerAnimations';
import type { QuickActionsAction, QuickActionsSelector } from './QuickAction';
import QuickActionsSlice from './QuickAction';
import type { RadialMenuAction, RadialMenuSelector } from './RadialMenuSlice';
import RadialMenuSlice from './RadialMenuSlice';
import type { SpecMenuAction, SpecMenuSelector } from './SpecMenu';
import SpecMenuSlice from './SpecMenu';
import type { SpeedometerAction, SpeedometerSelector } from './SpeedometerSlice';
import SpeedometerSlice from './SpeedometerSlice';

const hudReducers = {
    [HudSlice.name]: HudSlice.reducer,
    [RadialMenuSlice.name]: RadialMenuSlice.reducer,
    [SpeedometerSlice.name]: SpeedometerSlice.reducer,
    [DocumentsSlice.name]: DocumentsSlice.reducer,
    [SpecMenuSlice.name]: SpecMenuSlice.reducer,
    [LicensePlateSlice.name]: LicensePlateSlice.reducer,
    [MiniGameSlice.name]: MiniGameSlice.reducer,
    [QuickActionsSlice.name]: QuickActionsSlice.reducer,
    [HudInventory.name]: HudInventory.reducer,
    [PlayerAnimationsSlice.name]: PlayerAnimationsSlice.reducer,
};

const hudActions = {
    [HudSlice.name]: HudSlice.actions,
    [RadialMenuSlice.name]: RadialMenuSlice.actions,
    [SpeedometerSlice.name]: SpeedometerSlice.actions,
    [DocumentsSlice.name]: DocumentsSlice.actions,
    [SpecMenuSlice.name]: SpecMenuSlice.actions,
    [LicensePlateSlice.name]: LicensePlateSlice.actions,
    [MiniGameSlice.name]: MiniGameSlice.actions,
    [QuickActionsSlice.name]: QuickActionsSlice.actions,
    [HudInventory.name]: HudInventory.actions,
    [PlayerAnimationsSlice.name]: PlayerAnimationsSlice.actions,
};

type hudEmit = HudAction &
    RadialMenuAction &
    SpeedometerAction &
    DocumentsAction &
    SpecMenuAction &
    MiniGameAction &
    LicensePlateAction &
    QuickActionsAction &
    HudInventoryAction &
    PlayerAnimationsAction;

type hudOn = HudSelector &
    RadialMenuSelector &
    SpeedometerSelector &
    DocumentsSelector &
    SpecMenuSelector &
    LicensePlateSelector &
    MiniGameSelector &
    QuickActionsSelector &
    HudInventorySelector &
    PlayerAnimationsSelector;

export { hudActions, hudReducers, type hudEmit, type hudOn };
