import { TInventoryServerItem } from '@shared/inventory/inventory.type';
import { IAttachedDataObject } from '@shared/streamer/IAttachedDataObject';
import * as alt from 'alt-shared';

export interface IInvetoryStreamer {
  model: string;
  position: alt.Vector3;
  rotation: alt.Vector3;
  onGroundProperly: boolean;
  attachData: IAttachedDataObject;
  modelHash: string;
  lifeTime: number;
  metaData: TInventoryServerItem['data']['metaData'];
  gameObject?: any;
  labelId?: number;
}
