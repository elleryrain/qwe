import { ILabel } from '@shared/labels/ILabels';
import { IMarker } from '@shared/marker/IMarker';
import { IPed } from '@shared/ped/IPed';
import { EntityEnum } from './entity.enums';
import { INameTag } from '@shared/nameTags/nameTags.inter';
import { IClientCheckpoint } from '@shared/checkpoint/checkpoint.iter';
import { TCreateServerInteractClientColShape } from '@shared/clientColshape/clientColshape.inter';
import { TSyncLocalObject } from '@shared/objectManger/objectManager.type';

export interface EntityTypeMap {
  Labels: ILabel;
  Marker: IMarker;
  Ped: IPed;
  NameTag: INameTag;
  Colshape: TCreateServerInteractClientColShape;
  Checkpoint: IClientCheckpoint;
  LocalObject: TSyncLocalObject;
}

export type KeysOfEntityEnum = keyof typeof EntityEnum;

export type EntityData<T extends KeysOfEntityEnum> = T extends keyof EntityTypeMap ? EntityTypeMap[T] : never;
