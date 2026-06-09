import { TCreateInteractColShape } from '@shared/interactColshape/interactColshape.type';

export type TCreateServerInteractClientColShape = TCreateInteractColShape & {
  uidCallbackEnter?: string;
  uidCallbackLeave?: string;
  uidCallbackInteract?: string;
};

export type TCreateClientInteractClientColShape = Pick<TCreateInteractColShape, 'ColshapeData' | 'ColshapeId' | 'interactButton' | 'filter'> & {
  uidCallbackEnter: string;
  uidCallbackLeave: string;
  uidCallbackInteract: string;
};
