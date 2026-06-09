// import { ClientColShapeEntity } from "@server/fabrics/fabClientColshape/clientColshape";
import { TCreateServerInteractClientColShape } from "@shared/clientColshape/clientColshape.inter";
import { TNpcServer } from "@shared/npc/npc.inter";
// import { BusinessNamespace } from "../business/business.types";

export namespace JobNamespace {
  // JOB STEPS

  export enum LoaderJobSteps {
    takeItem = "takeItem",
    putItem = "putItem",
  }

  export enum GarbageTruckJobSteps {
    readyToStart = "readyToStart",
    processPoints = "processPoints",
    dropOffTrash = "dropOffTrash",
  }

  export enum CourierJobSteps {
    chooseList = "chooseList",
    processPoints = "processPoints",
  }

  export enum ExpeditorJobSteps {
    readyToStart = "readyToStart",
    chooseOrder = "chooseOrder",
    orderDelivery = "orderDelivery",
  }

  export enum AutobusJobSteps {
    readyToStart = "readyToStart",
    processPoints = "processPoints",
  }

  // JOB EVENTS

  export enum JobEvents {
    fire = "JobEvents:fire",
    checkIdle = "JobEvents:checkIdle",

    // FOR JOBS WITH TIMERS
    startTimer = "AutobusEvents:startTimer",
    resetTimer = "AutobusEvents:resetTimer",
  }

  export enum ExpeditorEvents {
    hire = "ExpeditorEvents:hire",
    fire = "ExpeditorEvents:fire",
    takeOrder = "ExpeditorEvents:takeOrder",
    loadOrder = "ExpeditorEvents:loadOrder",
    loadOffOrder = "ExpeditorEvents:loadOffOrder",
    leftVehicle = "ExpeditorEvents:leftVehicle",
    enterVehicle = "ExpeditorEvents:enterVehicle",
  }

  export enum LoaderEvents {
    interactNpc = "LoaderEvents:interactNpc",
    takeCrate = "LoaderEvents:takeCrate",
    success = "LoaderEvents:success",
    fire = "LoaderEvents:fire",
  }
  export enum CourierEvents {
    hire = "CourierEvents:hire",
    fire = "CourierEvents:fire",
    selectList = "CourierEvents:selectList",
    interactWithPoint = "CourierEvents:interactWithPoint",
  }
  export enum GarbageTrunkEvents {
    hire = "GarbageTrunkEvents:hire",
    fire = "GarbageTrunkEvents:fire",
    sitInVehicle = "GarbageTrunkEvents:sitInVehicle",
    reachStopPoint = "GarbageTrunkEvents:reachStopPoint",
    takeTrash = "GarbageTrunkEvents:takeTrash",
    deliverTrash = "GarbageTrunkEvents:deliverTrash",
    dropOffTrash = "GarbageTrunkEvents:dropOffTrash",
  }

  export enum MedicEvents {
    addRequest = "MedicEvents:addRequest",
  }

  export enum AutobusEvents {
    hire = "AutobusEvents:hire",
    fire = "AutobusEvents:fire",
    sitInVehicle = "AutobusEvents:sitInVehicle",
    reselectCurrentList = "AutobusEvents:reselectCurrentList",
    interactWithStopPoint = "AutobusEvents:interactWithStopPoint",
    reachFollowPoint = "AutobusEvents:reachFollowPoint",
  }

  export enum JobDialogEvents {
    LoaderDialog = "JobDialogEvents:LoaderDialog",
    CourierDialog = "JobDialogEvents:CourierDialog",
    GarbageTruckDialog = "GarbageTruckDialog:GarbageDialog",
    AutobusDialog = "AutobusDialog:AutobusDialog",
    ExpeditorDialog = "ExpeditorDialog:ExpeditorDialog",
  }

  // JOB CONFIG

  export interface IExpeditorOrder {
    id: string;
    expeditorMaterialPrice: number;
    count: number;
    loadOffPoint: Vector3;
    initialMaterialPrice: number;
    // businessId: BusinessNamespace.BusinessTypeWithID;
  }

  export enum EExpeditorPointType {
    takeOrder = "takeOrder",
    loadOffOrder = "loadOffOrder",
  }

  export interface IExpeditorPoint {
    pointType: EExpeditorPointType;
    point: Vector3;
  }

  export enum EGarbagePointType {
    stop = "stop",
    takeTrash = "takeTrash",
    deliverTrash = "deliverTrash",
    dropOffTrash = "dropOffTrash",
  }

  export interface IGarbagePoint {
    stopType: EGarbagePointType;
    stop: Vector3;
    takeTrashType: EGarbagePointType;
    takeTrash: Vector3;
  }

  export enum EAutobusPointType {
    stop = "stop",
    follow = "follow",
  }

  export enum ECourierPoinType {
    list = "list",
    point = "point",
  }

  export interface IAutobusPoint {
    type: EAutobusPointType;
    position: Vector3;
  }

  export enum JobsTypes {
    COURIER_JOB = "courier_job",
    TAXI_JOB = "taxi_job",
    LUMBER_JOB = "lumber_job",
    BRICK_JOB = "brick_job",
    LOADER_JOB = "loader_job",
    MEDIC_JOB = "medic_job",
    GARBAGE_TRUCK_JOB = "garbage_truck_job",
    AUTOBUS_JOB = "autobus_job",
    EXPEDITOR_JOB = "expeditor_job",
  }

  export type JobsConfig = Record<
    JobNamespace.JobsTypes,
    JobNamespace.JobsConfigBody
  >;

  export type JobClothe = {
    top: number;
    down: number;
    shoes: number;
    hat: number;
    under: number;
    torso: number;
  };

  export type JobTypeClothe = {
    f: JobClothe;
    m: JobClothe;
  };

  export interface JobsConfigBody {
    id: string;
    ped: TNpcServer;
    payment: number;
    jobPoints?: JobColshape[];
  }

  export interface JobColshape extends TCreateServerInteractClientColShape {
    step?: string | number;
    index?: string | number;
    jobDataType?: string | number;
  }

  // JOB STATE

  export type JobsState = JobCourierState | JobLoaderState;

  export interface JobBaseState {
    money: number;
  }

  export interface JobExpeditorState extends JobBaseState {
    currentStep: ExpeditorJobSteps | null;
    currentOrder: IExpeditorOrder | null;
    currentArrowId: string | null;
    currentVEAId: number | null;
    currentVehicleId: number | null;
    currentMaterial: number;
    loadingMaterials: boolean;
    meta: Record<
      ExpeditorJobSteps,
      {
        // loadColshape: ClientColShapeEntity;
        // loadOffColshape: ClientColShapeEntity;
      }
    >;
  }

  export interface JobGarbageTrunkState extends JobBaseState {
    currentVehicleId: number;
    currentStep: GarbageTruckJobSteps | null;
    currentArrowId: string;
    currentVEAId: number;
    meta: Record<
      GarbageTruckJobSteps,
      {
        // currentIndex: number;
        // colshape: ClientColShapeEntity;
      }
    >;
  }

  export interface JobCourierState extends JobBaseState {
    currentList: number;
    currentStep: CourierJobSteps | null;
    meta: Record<
      CourierJobSteps,
      {
        // currentIndex: number;
        // colshape: ClientColShapeEntity;
      }
    >;
  }

  export interface JobLoaderState extends JobBaseState {
    currentStep: LoaderJobSteps | null;
    meta: Record<
      LoaderJobSteps,
      {
        // currentIndex: number;
        // colshape: ClientColShapeEntity;
      }
    >;
  }

  export interface JobAutobusState extends JobBaseState {
    currentStep: AutobusJobSteps | null;
    currentList: number;
    currentVehicleId: number;
    currentArrowId: number;
    currentVEAId: number;
    meta: Record<
      AutobusJobSteps,
      {
        // currentIndex: number;
        // colshape: ClientColShapeEntity;
      }
    >;
  }

  // JOB NOTIFIES

  export const jobsNotifyConfig = {
    hiried: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успешно",
          description: "Вы устроились на работу",
          timeout: 2000,
          infoType: "success",
        },
      ]);
    },
    dismised: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успешно",
          description: "Вы уволились с работы",
          timeout: 2000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.LOADER_JOB}_put_crate`]: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успешно",
          description: "Отправляйтесь к новой точке",
          timeout: 2000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.LOADER_JOB}_fail_put_crate`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Неудачно",
          description: "Отправляйтесь к новой точке",
          timeout: 2000,
          infoType: "error",
        },
      ]);
    },
    unique_job: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: "Вы уже устроены на другую работу",
          timeout: 2000,
          infoType: "error",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_accept_offer`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление",
          description:
            "Вы можете уволиться с работы, подойдя к администратору ПВЗ",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_no_enough_space`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление",
          description: "У вас недостаточно места в инветаре",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_choose_list`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Отправляйтесь к первой точке на карте",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_accept_point`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Посылка доставлена",
          description: "Направляйтесь к следующей точке на карте",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_finish_all_points`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Все посылки доставлены",
          description:
            "Направляйтесь в ПВЗ, чтобы взять новый маршрутный лист или получить деньги.",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_last_point`]: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Маршрут выполнен",
          description: "Вы можете сменить маршрут у администратора",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_stop_point`]: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успех",
          description: "Направляйтесь к следующей точке на карте",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    no_driving_license: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: "Вам необходимо получить водительские права",
          timeout: 4000,
          infoType: "error",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_select_way_error`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: "Вам необходимо выбрать маршрут",
          timeout: 4000,
          infoType: "error",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_stop_wait`]: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Ожидайте пассажиров на остановке",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_order_accept`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Контракт взят. Отправляйтесь к точке на карте",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_order_updated`]: (
      player: IPlayer,
      data: IExpeditorOrder
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успех ",
          description: `Контракт обновлен. Осталось доставить ${data.count} шт. материалов.`,
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_order_removed`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успех",
          description:
            "Контракт выполнен. Вы можете взять новый контракт у начальника склада",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_order_removed_other_players`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Успех",
          description:
            "Контракт выполнен другим игроком. Вы можете взять новый контракт у начальника склада",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_point`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Ожидайте окончания загрузки товара",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_new_order`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description:
            "На складе появился новый контракт. Вы можете вернуться в порт и узнать подробности.",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_contract_accept`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Контракт взят. Отправляйтесь к точке выгрузки.",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_partial_delivery`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Контракт почти выполнен",
          description:
            "Часть материалов доставлена. Вы можете вернуться в порт, чтобы загрузить оставшиеся.",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_complete_delivery`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Контракт выполнен",
          description: "Материалы доставлены. Вы можете взять новый контракт.",
          timeout: 4000,
          infoType: "success",
        },
      ]);
    },

    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_car_spawn`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Заберите машину на парковке",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_no_material`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление",
          description:
            "Для взятия первого контракта необходимо закупить товар на складе",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_too_many_materials`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: "Количество материалов не должно превышать 1000",
          timeout: 4000,
          infoType: "error",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_wrong_format`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: "Вы ввели нечисловое значение",
          timeout: 4000,
          infoType: "error",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_fire_info`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление",
          description:
            "Вы можете уволиться с работы, подойдя к начальнику склада товаров ",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_car_first_enter`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Загрузите товар на складе",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_off_point`]: (
      player: IPlayer
    ) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Ожидайте окончания выгрузки товара",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    veh_impound: (player: IPlayer) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Уведомление ",
          description: "Ваш транспорт эвакуирован",
          timeout: 4000,
          infoType: "warning",
        },
      ]);
    },
    low_level: (player: IPlayer, requeredLevel: number) => {
      player.showNotify([
        {
          id: `${new Date().getTime()}`,
          title: "Ошибка",
          description: `Необходимо достичь ${requeredLevel} персонажа`,
          timeout: 4000,
          infoType: "error",
        },
      ]);
    },
  };
}
