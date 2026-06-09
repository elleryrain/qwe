export namespace SyncedMetaNamespace {
  export const SyncedMetaKeys = {
    callState: 'callState',
    staticId: 'staticId',
    carriedByStaticId: 'carriedByStaticId',
    carriedStaticId: 'carriedStaticId',
  } as const;

  export type SyncedMetaKey = (typeof SyncedMetaKeys)[keyof typeof SyncedMetaKeys];

  export type TSyncedMeta = {
    [SyncedMetaKeys.callState]: CallStatus;
    [SyncedMetaKeys.staticId]: string;
    [SyncedMetaKeys.carriedByStaticId]: string | undefined;
    [SyncedMetaKeys.carriedStaticId]: string | undefined;
  };

  export enum CallStatus {
    Idle = '0', // Не находится в звонке
    Calling = '1', // Пытается дозвониться
    Receiving = '2', // До игрока пытаются дозвониться
    InCall = '3', // В звонке
  }
}
