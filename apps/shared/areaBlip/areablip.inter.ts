import { BlipColor, BlipSprite } from 'alt-shared';

export interface IAreaBlipServer {
  sprite: BlipSprite;
  color: BlipColor;
  scale: number;
  name: string;
  short: boolean;
  pos: Vector3;
  width: number;
  height: number;
}
