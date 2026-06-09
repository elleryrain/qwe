import { KeyCode } from 'alt-shared';
import { TFilterInteractColShape } from './interactColshape.type';
import { Entity } from 'alt-server';

export interface IInteractColshape {
  enterCallback: (player: Entity, ...args: any) => void;
  leaveCallback: (player: Entity, ...args: any) => void;
  interactCallback: (player: Entity, ...args: any) => void | Promise<void>;
  interactButton?: KeyCode;
  filter?: TFilterInteractColShape;
}
