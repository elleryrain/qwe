import { KeysOfEntityEnum } from '@shared/entities/entity.types';

export type TAttachData = {
  entityId: number | string;
  entityType: KeysOfEntityEnum;
};
