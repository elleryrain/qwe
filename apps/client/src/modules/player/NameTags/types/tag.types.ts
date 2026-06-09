export interface ITagRenderData {
  name: string;
  isChatting: boolean;
  staticId: string;
  id: number;
  fontSize: number;
  scale: number;
  isKnown: boolean;
}

export interface IRenderPosition {
  basePos: Vector3;
  velocity: Vector3;
  frameTime: number;
}
