import type { DonationShopAction, DonationShopSelector } from './DonationShop';
import DonationShopSlice from './DonationShop';
import type { PlayersAction, PlayersSelector } from './Players';
import PlayersSlice from './Players';
import type { QuestsAction, QuestsSelector } from './Quests';
import QuestsSlice from './Quests';
import type { ReportChatAction, ReportChatSelector } from './ReportChatSlice';
import ReportChatSlice from './ReportChatSlice';
import type { SettingsAction, SettingsSelector } from './SettingsSlice';
import SettingsSlice from './SettingsSlice';
import type { StatsAction, StatsSelector } from './StatsSlice';
import StatsSlice from './StatsSlice';

const dashboardReducers = {
    [ReportChatSlice.name]: ReportChatSlice.reducer,
    [SettingsSlice.name]: SettingsSlice.reducer,
    [StatsSlice.name]: StatsSlice.reducer,
    [QuestsSlice.name]: QuestsSlice.reducer,
    [PlayersSlice.name]: PlayersSlice.reducer,
    [DonationShopSlice.name]: DonationShopSlice.reducer,
};

const dashboardActions = {
    [ReportChatSlice.name]: ReportChatSlice.actions,
    [SettingsSlice.name]: SettingsSlice.actions,
    [StatsSlice.name]: StatsSlice.actions,
    [QuestsSlice.name]: QuestsSlice.actions,
    [PlayersSlice.name]: PlayersSlice.actions,
    [DonationShopSlice.name]: DonationShopSlice.actions,
};


type dashboardEmit = ReportChatAction &
    SettingsAction &
    StatsAction &
    QuestsAction &
    PlayersAction &
    DonationShopAction;

type dashboardOn = ReportChatSelector &
    SettingsSelector &
    StatsSelector &
    QuestsSelector &
    PlayersSelector &
    DonationShopSelector;

export { dashboardActions, dashboardReducers, type dashboardEmit, type dashboardOn };
