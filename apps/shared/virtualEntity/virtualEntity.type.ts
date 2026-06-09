import { virtualEntityTypes } from './virtualEntity.const';

export type TPariacleVE = {
  lib: string;
  name: string;
  scale: number;
  rot: Vector3;
};

export type TActivableVE = {
  active: boolean;
};

export type TVirtualEntityData = {
  particle?: TActivableVE & TPariacleVE;
};

export type TCreateVirtualEntity<T extends keyof typeof virtualEntityTypes> = {
  id: number;
  group: string;
  pos: Vector3;
  data: {
    type: T;
  } & TVirtualEntityData[T];
};
