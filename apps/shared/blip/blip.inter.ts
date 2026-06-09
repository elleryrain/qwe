import { BlipColor, BlipSprite } from 'alt-shared';

export interface IBlipPoint {
  sprite: BlipSprite;
  color: BlipColor;
  scale: number;
  name: string;
  short: boolean;
  pos: { x: number; y: number; z: number };
}
