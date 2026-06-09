import { Vector3 } from 'alt-shared';

export type TObject = {
  dim?: number;
  pos?: Vector3;
  rot?: Vector3;
  model?: string;
  alpha?: number;
  collision?: boolean;
  frozen?: boolean;
};

export type TSyncLocalObject = {
  id: string;
  model: string;
  owner: number;
  rot?: Vector3;
  pos?: Vector3;
  streamDistance?: number;
  attachPreset?: string;
};
