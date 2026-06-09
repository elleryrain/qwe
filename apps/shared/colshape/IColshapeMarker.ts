import { IColShapeTemplate } from './IColshapeTemplate';

export type IClientColshapeMarker = {
  type: IColShapeTemplate['ColshapeData']['marker']['typeId'];
  color: IColShapeTemplate['ColshapeData']['color'];
  scale: IColShapeTemplate['ColshapeData']['scale'];
  position: IColShapeTemplate['ColshapeData']['position'];
  rotation?: IColShapeTemplate['ColshapeData']['rotation'];
  dim: IColShapeTemplate['ColshapeData']['dim'];
  faceCam?: IColShapeTemplate['ColshapeData']['marker']['faceCam'];
};
