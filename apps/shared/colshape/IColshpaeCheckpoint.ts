import { IColShapeTemplate } from './IColshapeTemplate';

export type IClientColshapeCheckpoint = {
  type?: number;
  position: IColShapeTemplate['ColshapeData']['position'];
  nextPos: IColShapeTemplate['ColshapeData']['position'];
  scale?: Pick<IColShapeTemplate['ColshapeData']['scale'], 'radius' | 'height'>;
  rgbColor?: IColShapeTemplate['ColshapeData']['color'];
  rgbIcon?: IColShapeTemplate['ColshapeData']['color'];
  distance?: number;
  dim?: IColShapeTemplate['ColshapeData']['dim'];
};
