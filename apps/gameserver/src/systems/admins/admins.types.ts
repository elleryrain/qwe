export namespace AdminNamespace {
  export enum AdminLevel {
    admin_level_1 = "admin_level_1",
    admin_level_2 = "admin_level_2",
    admin_level_3 = "admin_level_3",
    admin_level_4 = "admin_level_4",
    admin_level_5 = "admin_level_5",
    admin_level_6 = "admin_level_6",
    admin_level_7 = "admin_level_7",
    admin_level_8 = "admin_level_8",
    admin_level_9 = "admin_level_9",
  }

  export const AdminLevelHierarchy = {
    [AdminLevel.admin_level_1]: 1,
    [AdminLevel.admin_level_2]: 2,
    [AdminLevel.admin_level_3]: 3,
    [AdminLevel.admin_level_4]: 4,
    [AdminLevel.admin_level_5]: 5,
    [AdminLevel.admin_level_6]: 6,
    [AdminLevel.admin_level_7]: 7,
    [AdminLevel.admin_level_8]: 8,
    [AdminLevel.admin_level_9]: 9,
  } as const;

  export const getAdminLevelByValue = (value: number): string | undefined => {
    return AdminLevel[value] as string | undefined;
  };

  export enum AdminPage {
    page_test = "page_test",
    page2_test = "page2_test",
    oleg_page = "oleg_page",
  }

  export type AdminPageKey = keyof typeof AdminPage;

  export enum ECommandColor {
    GREEN = "#37A446",
    BLUE = "#00A3FF",
    RED = "#FF1111",
  }

  export enum ECommandSpec {
    slap = "slap",
    freeze = "freeze",
    unfreeze = "unfreeze",
    checkpass = "checkpass",
    checkinv = "checkinv",
    getsoc = "getsoc",
    getip = "getip",
    goto = "goto",
  }

  export type TPlayerInfo = {
    health: number;
    armour: number;
    level: number;
    id: number;
    staticId: string;
    cash: number;
    bank: number;
    donate: number;
    inVehId: string;
    warnLevel: number;
    inGreenZone: boolean;
    world: number;
  };

  export enum AdminRoute {
    REPORT = "report",
    STATS = "stats",
    RULES = "rules",
    COMMANDS = "commands",
  }

  export enum AdminCommands {
    teleport = "teleport",
    spec = "spec",
    close = "close",
    gethere = "gethere",
  }

  export const AdminCommandsNames = {
    [AdminCommands.close]: "Закрыть",
    [AdminCommands.teleport]: "Телепортироватся",
    [AdminCommands.spec]: "Следить",
    [AdminCommands.gethere]: "Телепортировать к себе",
  };

  //#region db types

  export type TServerDayStat = { closedReportsCount: number };
  export type TServerFiveDaysStat = { count: number; date: string };
}
