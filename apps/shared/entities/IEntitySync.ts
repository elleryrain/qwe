import { EntityData, KeysOfEntityEnum } from './entity.types';

export interface IEntitySync {
  onForceStreamIn<T extends KeysOfEntityEnum>(entityId: number[] | string[], entityData: Map<number | string, EntityData<T>>): void;
  onStreamIn<T extends KeysOfEntityEnum>(entityId: number[] | string[], entityData: Map<number | string, EntityData<T>>): void;
  onStreamOut(entityId: number[]): void;
  onUpdateData<T extends KeysOfEntityEnum>(entityId: number, entityData: EntityData<T>): void;
  onUpdatePosition(entityId: number, position: Vector3): void;
  onRemove(entityId): void;
}
