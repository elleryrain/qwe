import { parseStringEnumValues } from "../../gameserver/src/utils/enumKeys";

export enum EFractionPermissionCode {
  OPEN_STORAGE = "OPEN_STORAGE",
  LEADER = "LEADER",
}

export enum FractionTypes {
  gov = "gov",
  police = "police",
  army = "army",
  fsb = "fsb",
  ecc = "ecc",
}

export enum FractionGovRanks {
  GOV_EXPERT = "GOV_EXPERT",
  GOV_CHIEF_EXPERT = "GOV_CHIEF_EXPERT",
  GOV_SECURITY = "GOV_SECURITY",
  GOV_SECURITY_CHIEF = "GOV_SECURITY_CHIEF",
  GOV_MANAGEMENT_EMPLOYEE = "GOV_MANAGEMENT_EMPLOYEE",
  GOV_DEPUTY_HEAD_OF_MANAGEMENT = "GOV_DEPUTY_HEAD_OF_MANAGEMENT",
  GOV_HEAD_OF_MANAGEMENT = "GOV_HEAD_OF_MANAGEMENT",
  GOV_DEPUTY_MAYOR = "GOV_DEPUTY_MAYOR",
  GOV_FIRST_DEPUTY_MAYOR = "GOV_FIRST_DEPUTY_MAYOR",
  GOV_MAYOR = "GOV_MAYOR",
}

export enum FractionPoliceRanks {
  POLICE_PRIVATE = "POLICE_PRIVATE",
  POLICE_JUNIOR_SERGEANT = "POLICE_JUNIOR_SERGEANT",
  POLICE_SERGEANT = "POLICE_SERGEANT",
  POLICE_SENIOR_SERGEANT = "POLICE_SENIOR_SERGEANT",
  POLICE_WARRANT_OFFICER = "POLICE_WARRANT_OFFICER",
  POLICE_JUNIOR_LIEUTENANT = "POLICE_JUNIOR_LIEUTENANT",
  POLICE_LIEUTENANT = "POLICE_LIEUTENANT",
  POLICE_CAPTAIN = "POLICE_CAPTAIN",
  POLICE_MAJOR = "POLICE_MAJOR",
  POLICE_LIEUTENANT_COLONEL = "POLICE_LIEUTENANT_COLONEL",
  POLICE_COLONEL = "POLICE_COLONEL",
  POLICE_POLICE_GENERAL = "POLICE_GENERAL",
}

export enum FractionArmyRanks {
  ARMY_PRIVATE = "ARMY_PRIVATE",
  ARMY_CORPORAL = "ARMY_CORPORAL",
  ARMY_JUNIOR_SERGEANT = "ARMY_JUNIOR_SERGEANT",
  ARMY_SERGEANT = "ARMY_SERGEANT",
  ARMY_SENIOR_SERGEANT = "ARMY_SENIOR_SERGEANT",
  ARMY_WARRANT_OFFICER = "ARMY_WARRANT_OFFICER",
  ARMY_SENIOR_WARRANT_OFFICER = "ARMY_SENIOR_WARRANT_OFFICER",
  ARMY_MAJOR = "ARMY_MAJOR",
  ARMY_LIEUTENANT_COLONEL = "ARMY_LIEUTENANT_COLONEL",
  ARMY_COLONEL = "ARMY_COLONEL",
  ARMY_ARMY_GENERAL = "ARMY_ARMY_GENERAL",
}

export enum FractionFSBRanks {
  FSB_INTERN = "FSB_INTERN",
  FSB_SENIOR_WARRANT_OFFICER = "FSB_SENIOR_WARRANT_OFFICER",
  FSB_JUNIOR_LIEUTENANT = "FSB_JUNIOR_LIEUTENANT",
  FSB_LIEUTENANT = "FSB_LIEUTENANT",
  FSB_SENIOR_LIEUTENANT = "FSB_SENIOR_LIEUTENANT",
  FSB_CAPTAIN = "FSB_CAPTAIN",
  FSB_MAJOR = "FSB_MAJOR",
  FSB_LIEUTENANT_COLONEL = "FSB_LIEUTENANT_COLONEL",
  FSB_COLONEL = "FSB_COLONEL",
  FSB_MAJOR_GENERAL = "FSB_MAJOR_GENERAL",
}

export enum FractionECCRanks {
  ECC_ORDERLY = "ECC_ORDERLY",
  ECC_ASSISTANT_NURSE = "ECC_ASSISTANT_NURSE",
  ECC_NURSE = "ECC_NURSE",
  ECC_PARAMEDIC = "ECC_PARAMEDIC",
  ECC_INTERN_DOCTOR = "ECC_INTERN_DOCTOR",
  ECC_RESIDENT_DOCTOR = "ECC_RESIDENT_DOCTOR",
  ECC_THERAPIST = "ECC_THERAPIST",
  ECC_HEAD_OF_DEPARTMENT = "ECC_HEAD_OF_DEPARTMENT",
  ECC_DEPUTY_CHIEF_DOCTOR = "ECC_DEPUTY_CHIEF_DOCTOR",
  ECC_CHIEF_DOCTOR = "ECC_CHIEF_DOCTOR",
}

export enum TabletFractionsRoute {
  MAIN = "main",
  PLAYERS = "players",
  VEHICLES = "vehicles",
  WAREHOUSE = "warehouse",
  // NEWS = 'news',
  ECONOMY = "economy",
  // SETTINGS = 'settings',
}

export const FractionsRanksKeysArray: string[] = [
  ...parseStringEnumValues(FractionArmyRanks),
  ...parseStringEnumValues(FractionECCRanks),
  ...parseStringEnumValues(FractionFSBRanks),
  ...parseStringEnumValues(FractionGovRanks),
  ...parseStringEnumValues(FractionPoliceRanks),
];

export type FractionsRankUnion =
  | FractionArmyRanks
  | FractionECCRanks
  | FractionFSBRanks
  | FractionGovRanks
  | FractionPoliceRanks;

export const FractionsRanksRussianNames: Record<FractionsRankUnion, string> = {
  [FractionECCRanks.ECC_ASSISTANT_NURSE]: "Помощник мед брата",
  [FractionECCRanks.ECC_ORDERLY]: "Санитар",
  [FractionECCRanks.ECC_NURSE]: "Медбрат",
  [FractionECCRanks.ECC_PARAMEDIC]: "Фельдшер",
  [FractionECCRanks.ECC_INTERN_DOCTOR]: "Врач интерн",
  [FractionECCRanks.ECC_RESIDENT_DOCTOR]: "Врач-ординатор",
  [FractionECCRanks.ECC_THERAPIST]: "Терапевт",
  [FractionECCRanks.ECC_HEAD_OF_DEPARTMENT]: "Заведующий отделением",
  [FractionECCRanks.ECC_DEPUTY_CHIEF_DOCTOR]: "Заместитель главврача",
  [FractionECCRanks.ECC_CHIEF_DOCTOR]: "Главный врач",
  [FractionGovRanks.GOV_EXPERT]: "Эксперт",
  [FractionGovRanks.GOV_CHIEF_EXPERT]: "Главный эксперт",
  [FractionGovRanks.GOV_SECURITY]: "Охранник",
  [FractionGovRanks.GOV_SECURITY_CHIEF]: "Начальник охраны",
  [FractionGovRanks.GOV_MANAGEMENT_EMPLOYEE]: "Сотрудник управления",
  [FractionGovRanks.GOV_DEPUTY_HEAD_OF_MANAGEMENT]:
    "Заместитель начальника управления",
  [FractionGovRanks.GOV_HEAD_OF_MANAGEMENT]: "Начальник управления",
  [FractionGovRanks.GOV_DEPUTY_MAYOR]: "Заместитель мэра",
  [FractionGovRanks.GOV_FIRST_DEPUTY_MAYOR]: "Первый заместитель мэра",
  [FractionGovRanks.GOV_MAYOR]: "Мэр",
  [FractionArmyRanks.ARMY_PRIVATE]: "Рядовой",
  [FractionArmyRanks.ARMY_CORPORAL]: "Ефрейтор",
  [FractionArmyRanks.ARMY_JUNIOR_SERGEANT]: "Младший сержант",
  [FractionArmyRanks.ARMY_SERGEANT]: "Сержант",
  [FractionArmyRanks.ARMY_SENIOR_SERGEANT]: "Старший сержант",
  [FractionArmyRanks.ARMY_WARRANT_OFFICER]: "Прапорщик",
  [FractionArmyRanks.ARMY_SENIOR_WARRANT_OFFICER]: "Старший прапорщик",
  [FractionArmyRanks.ARMY_MAJOR]: "Майор",
  [FractionArmyRanks.ARMY_LIEUTENANT_COLONEL]: "Подполковник",
  [FractionArmyRanks.ARMY_COLONEL]: "Полковник",
  [FractionArmyRanks.ARMY_ARMY_GENERAL]: "Генерал армии",
  [FractionPoliceRanks.POLICE_PRIVATE]: "Рядовой полиции",
  [FractionPoliceRanks.POLICE_JUNIOR_SERGEANT]: "Младший сержант полиции",
  [FractionPoliceRanks.POLICE_SERGEANT]: "Сержант полиции",
  [FractionPoliceRanks.POLICE_SENIOR_SERGEANT]: "Старшина полиции",
  [FractionPoliceRanks.POLICE_WARRANT_OFFICER]: "Прапорщик полиции",
  [FractionPoliceRanks.POLICE_JUNIOR_LIEUTENANT]: "Младший лейтенант полиции",
  [FractionPoliceRanks.POLICE_LIEUTENANT]: "Лейтенант полиции",
  [FractionPoliceRanks.POLICE_CAPTAIN]: "Капитан полиции",
  [FractionPoliceRanks.POLICE_MAJOR]: "Майор полиции",
  [FractionPoliceRanks.POLICE_LIEUTENANT_COLONEL]: "Подполковник полиции",
  [FractionPoliceRanks.POLICE_COLONEL]: "Полковник полиции",
  [FractionPoliceRanks.POLICE_POLICE_GENERAL]: "Генерал полиции",
  [FractionFSBRanks.FSB_INTERN]: "Стажер ФСБ",
  [FractionFSBRanks.FSB_SENIOR_WARRANT_OFFICER]: "Старший прапорщик ФСБ",
  [FractionFSBRanks.FSB_JUNIOR_LIEUTENANT]: "Младший лейтенант ФСБ",
  [FractionFSBRanks.FSB_LIEUTENANT]: "Лейтенант ФСБ",
  [FractionFSBRanks.FSB_SENIOR_LIEUTENANT]: "Старший лейтенант ФСБ",
  [FractionFSBRanks.FSB_CAPTAIN]: "Капитан ФСБ",
  [FractionFSBRanks.FSB_MAJOR]: "Майор ФСБ",
  [FractionFSBRanks.FSB_LIEUTENANT_COLONEL]: "Подполковник ФСБ",
  [FractionFSBRanks.FSB_COLONEL]: "Полковник ФСБ",
  [FractionFSBRanks.FSB_MAJOR_GENERAL]: "Генерал-майор ФСБ",
};

