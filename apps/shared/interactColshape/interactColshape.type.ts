import { IColShapeTemplate } from '@shared/colshape/IColshapeTemplate';
import { IInteractColshape } from './interactColshape.inter';

export type TCreateInteractColShape = IColShapeTemplate &
  IInteractColshape & {
    typeChecking?: 'soft' | 'strong';
    businessType?: string;
    fractionId?: number;
    meta?: {
      fx?: { pos: Vector3; rot: Vector3 }[];
      ve?: { id: string; group: string }[];
    };
  };
export type TFilterInteractColShape = 'All' | 'Player' | 'Vehicle';
