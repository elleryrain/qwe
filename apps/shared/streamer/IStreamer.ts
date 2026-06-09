import alt from 'alt-server';
import { IAttachedDataObject } from './IAttachedDataObject';

export interface IStreamer {
  model: string;
  position: alt.Vector3;
  rotation: alt.Vector3;
  onGroundProperly: boolean;
  attachData: IAttachedDataObject;
  modelHash: string;
}
