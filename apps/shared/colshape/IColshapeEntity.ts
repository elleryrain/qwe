import { TInteractionModalConfig } from '@eventsType/InteractionModals';
import { IBlipPoint } from '@shared/blip/blip.inter';
import { Colshape } from 'alt-server';
import { IClientColshapeCheckpoint } from './IColshpaeCheckpoint';

export interface IColShapeEntity {
  ColshapeId?: string;
  ColshapeData: {
    type?: ColShapeType;
    position: {
      x: number;
      y: number;
      z: number;
    };
    rotation?: {
      x: number;
      y: number;
      z: number;
    };
    scale: {
      width?: number;
      height?: number;
      radius?: number;
    };
    color?: {
      r: number;
      g: number;
      b: number;
      a: number;
    };
    orientation?: {
      x: number;
      y: number;
      z: number;
    };
    helpNotify?: TInteractionModalConfig;
    marker?: {
      typeId: number;
      faceCam?: boolean;
      position: {
        x: number;
        y: number;
        z: number;
      };
      scale: {
        width?: number;
        height?: number;
        radius?: number;
      };
    };
    checkpoint?: IClientColshapeCheckpoint;
    blip?: IBlipPoint;
    dim?: number;
    nametag?: string;
  };
  ColshapeEntity: Colshape | null;
}

export type TColshapeData = Pick<IColShapeEntity, 'ColshapeData'>;
