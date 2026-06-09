import { CheckpointType } from 'alt-shared';

export interface IClientCheckpoint {
  type: CheckpointType;
  pos: Vector3;
  nextPos: Vector3;
  radius: number;
  height: number;
  rgbColor: RGBA;
  rgbIcon: RGBA;
  distance: number;
}
