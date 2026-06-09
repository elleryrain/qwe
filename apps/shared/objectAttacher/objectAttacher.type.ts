import { EItemType } from '@shared/inventory/inventory.const';
import { attacherPresetNames } from './objectAttacher.const';

export type TAttachObject = {
  boneId: number;
  objName: string;
  pos: Vector3;
  rot: Vector3;
  constAnim?: string;
  enterAnim?: string;
  exitAnim?: string;
};

export type TAttachConfig = {
  [k in keyof typeof attacherPresetNames]: TAttachObject;
};
