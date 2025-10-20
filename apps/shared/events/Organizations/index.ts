import type { BankAction, BankSelector } from './BankSlice';
import BankSlice from './BankSlice';
import type { DrivingSchoolAction, DrivingSchoolSelector } from './DrivingSchool';
import DrivingSchool from './DrivingSchool';
import type { EmploymentCenterAction, EmploymentCenterSelector } from './EmploymentCenter';
import EmploymentCenter from './EmploymentCenter';
import type { GasStationAction, GasStationSelector } from './GasStation';
import GasStationSlice from './GasStation';
import type { MarketAction, MarketSelector } from './Market';
import MarketSlice from './Market';
import type { VehicleRentAction, VehicleRentSelector } from './VehicleRent';
import VehicleRent from './VehicleRent';

const organizationsReducers = {
    [GasStationSlice.name]: GasStationSlice.reducer,
    [EmploymentCenter.name]: EmploymentCenter.reducer,
    [BankSlice.name]: BankSlice.reducer,
    [MarketSlice.name]: MarketSlice.reducer,
    [VehicleRent.name]: VehicleRent.reducer,
    [DrivingSchool.name]: DrivingSchool.reducer

};

const organizationsActions = {
    [GasStationSlice.name]: GasStationSlice.actions,
    [EmploymentCenter.name]: EmploymentCenter.actions,
    [BankSlice.name]: BankSlice.actions,
    [MarketSlice.name]: MarketSlice.actions,
    [VehicleRent.name]: VehicleRent.actions,
    [DrivingSchool.name]: DrivingSchool.actions
};

type organizationsEmit = GasStationAction &
    EmploymentCenterAction &
    BankAction &
    MarketAction &
    VehicleRentAction & 
    DrivingSchoolAction;

type organizationsOn = GasStationSelector &
    EmploymentCenterSelector &
    BankSelector &
    MarketSelector &
    VehicleRentSelector &
    DrivingSchoolSelector;

export {
    organizationsActions,
    organizationsReducers,
    type organizationsEmit,
    type organizationsOn,
};
