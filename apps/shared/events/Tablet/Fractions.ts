import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    TFractionAction,
    TFractionActionType,
    TFractionEconomySlider,
    TFractionEmployee,
    TFractionEmployeesData,
    TFractionEmployeesSort,
    TFractionNewsItem,
    TFractionPlayerData,
    TFractionSettingsEntity,
    TFractionSettingsPermissions,
    TFractionVehicle,
    TFractionWarehouseAction,
    TFractionWarehouseItem,
} from '../../../shared/types/Tablet';
import { type TFractionConfig } from '../../../shared/types/Tablet';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import { getSelectors } from '../../../shared/utils/functions/utils';

export type TState = {
    isLeader: boolean;
    isGov: boolean;
    fractionConfig: TFractionConfig | null;
    playerData: TFractionPlayerData | null;
    currentActions: TFractionAction[];
    currentActionsType: TState['actionsTypes'][number]['emitId'];
    actionsTypes: TFractionActionType[];
    setNewActionsType: TState['currentActionsType'] | null;
    searchQuery: string | null;
    currentEmployeesList: TFractionEmployee[];
    currentEmployeesSort: TFractionEmployeesSort | null;
    newEmployeesSort: TFractionEmployeesSort | null;
    employeesData: TFractionEmployeesData | null;
    editableEmployee: TFractionEmployee['cid'] | null;
    editableEmployeeData: TFractionPlayerData | null;
    editableEmployeeActions: TFractionAction[];
    invitePlayer: string;
    newEmployeeStatus: {
        status: 'promotion' | 'demotion' | 'dismissal';
        emitId: string;
    } | null;
    vehicles: TFractionVehicle[];
    newVehicleLowestRang: { side: 'inc' | 'dec'; emitId: TFractionVehicle['emitId'] } | null;
    vehicleGps: TFractionVehicle['emitId'] | null;
    warehouseItems: TFractionWarehouseItem[];
    warehouseActions: TFractionWarehouseAction[];
    warehouseMaterials: { current: number; max: number } | null;
    news: TFractionNewsItem[];
    economySliders: TFractionEconomySlider[];
    newEconomySliderValue: {
        emitId: TFractionEconomySlider['emitId'];
        newValue: TFractionEconomySlider['current'];
    } | null;
    permissionsList: TFractionSettingsEntity[];
    newPermissions: TFractionSettingsPermissions | null;
    newPermissionsReset: {
        type: TState['permissionsList'][number]['type'];
        emitId: TState['permissionsList'][number]['items'][number]['emitId'];
    } | null;
    changeSettingsList: 'permissions' | 'time';
};

const initialState: TState = {
    isLeader: false,
    isGov: false,
    fractionConfig: null,
    playerData: null,
    currentActions: [],
    currentActionsType: 'fraction',
    setNewActionsType: null,
    actionsTypes: [],
    searchQuery: null,
    currentEmployeesList: [],
    currentEmployeesSort: null,
    newEmployeesSort: null,
    employeesData: null,
    editableEmployee: null,
    editableEmployeeData: null,
    editableEmployeeActions: [],
    invitePlayer: '',
    newEmployeeStatus: null,
    vehicles: [],
    newVehicleLowestRang: null,
    vehicleGps: null,
    warehouseItems: [],
    warehouseActions: [],
    warehouseMaterials: null,
    news: [],
    economySliders: [],
    newEconomySliderValue: null,
    permissionsList: [],
    newPermissions: null,
    newPermissionsReset: null,
    changeSettingsList: 'permissions',
};

const cefReducers = {
    /**
     * Ивент для изменения типа экшнов
     * @param state хранилище состояний
     * @param action.payload название
     */
    sendNewActionType: (state: TState, action: PayloadAction<TState['setNewActionsType']>) => {
        state.setNewActionsType = action.payload;
    },

    /**
     * Ивент для поиска по игрокам
     * @param state хранилище состояний
     * @param action.payload поисковая строка: имя или номер удостоверения
     */
    sendSearchQuery: (state: TState, action: PayloadAction<TState['searchQuery']>) => {
        state.searchQuery = action.payload;
    },

    /**
     * Ивент для отправки нового вида сортировки
     * @param state хранилище состояний
     * @param action.payload объект вида сортировки с 2 полями: вид сортировки и значение(по убыванию или возрастанию)
     */
    sendNewEmployeesSort: (state: TState, action: PayloadAction<TState['newEmployeesSort']>) => {
        state.newEmployeesSort = action.payload;
    },

    /**
     * Ивент для установки члена фракции для редактирования лидером
     * @param state хранилище состояний
     * @param action.payload cid члена фракции
     */
    setEditableEmployee: (state: TState, action: PayloadAction<TState['editableEmployee']>) => {
        state.editableEmployee = action.payload;
    },

    /**
     * Ивент для отправки инвайта во фракцию
     * @param state хранилище состояний
     * @param action.payload cid игрока
     */
    sendInvite: (state: TState, action: PayloadAction<TState['invitePlayer']>) => {
        state.invitePlayer = action.payload;
    },

    /**
     * Ивент изменения статуса сотрудника
     * @param state хранилище состояний
     * @param action.payload объект с айди игрока и новым статусом
     */
    sendNewEmployeeStatus: (state: TState, action: PayloadAction<TState['newEmployeeStatus']>) => {
        state.newEmployeeStatus = action.payload;
    },

    /**
     * Ивент для установки минимального ранга транспорта
     * @param state хранилище состояний
     * @param action.payload объект с айди транспорта и направлением (меньше\больше) изменения минимального ранга
     */
    sendNewVehicleLowerRang: (
        state: TState,
        action: PayloadAction<TState['newVehicleLowestRang']>,
    ) => {
        state.newVehicleLowestRang = action.payload;
    },

    /**
     * Ивент для запроса GPS транспорта
     * @param state хранилище состояний
     * @param action.payload айди транспорта
     */
    sendVehicleGps: (state: TState, action: PayloadAction<TState['vehicleGps']>) => {
        state.vehicleGps = action.payload;
    },

    /**
     * Ивент отправки нового значения слайдера
     * @param state хранилище состояний
     * @param action.payload объект с айди и новым значением
     */
    sendNewEconomySliderValue: (
        state: TState,
        action: PayloadAction<TState['newEconomySliderValue']>,
    ) => {
        state.newEconomySliderValue = action.payload;
    },

    /**
     * Ивент отправки новых полномочий отдела\ранга
     * @param state хранилище состояний
     * @param action.payload объект с типом (отдел\ранг), айди и новыми полномочиями
     */
    sendNewPermissions: (state: TState, action: PayloadAction<TState['newPermissions']>) => {
        state.newPermissions = action.payload;
    },

    /**
     * Ивент сброса полномочий ранга/отдела
     * @param state хранилище состояний
     * @param action.payload объект с айди и новыми полномочиями
     */
    sendNewPermissionsReset: (
        state: TState,
        action: PayloadAction<TState['newPermissionsReset']>,
    ) => {
        state.newPermissionsReset = action.payload;
    },

    /**
     * Ивент изменения вида листа настроек
     * @param state хранилище состояний
     * @param action.payload строка 'permissions' для настроек отдела, строка 'time' для установки времени собесов
     */
    sendNewSettingsList: (state: TState, action: PayloadAction<TState['changeSettingsList']>) => {
        state.changeSettingsList = action.payload;
    },
};

const localReducers = {};

const selectors = getSelectors(initialState, [
    'isLeader',
    'isGov',
    'fractionConfig',
    'playerData',
    'currentActions',
    'currentActionsType',
    'actionsTypes',
    'currentEmployeesList',
    'employeesData',
    'currentEmployeesSort',
    'editableEmployeeData',
    'editableEmployeeActions',
    'editableEmployee',
    'vehicles',
    'warehouseItems',
    'warehouseActions',
    'warehouseMaterials',
    'news',
    'economySliders',
    'permissionsList',
    'changeSettingsList',
]);

const TabletFractionsSlice = createSlice({
    name: 'TabletFractions',
    initialState,
    reducers: { ...selectors, ...cefReducers, ...localReducers },
    selectors: selectors,
});

export default TabletFractionsSlice;

type TabletFractionsActions = Omit<typeof TabletFractionsSlice.actions, keyof typeof localReducers>;
type TabletFractionsAction = ActionsToMap<TabletFractionsActions>;
type TabletFractionsSelectors = typeof TabletFractionsSlice.selectors;
type TabletFractionsSelector = SelectorsToMap<
    TabletFractionsSelectors,
    (typeof TabletFractionsSlice)['name']
>;

export type { TabletFractionsAction, TabletFractionsSelector };
