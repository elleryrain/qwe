import { CharacterCreationData } from '@shared/characterEdit/characterEdit.inter';
import { cameraTypes } from './config';

export enum CharacterCategoryType {
  // eyes = 'eyes',
  face = 'face',
  // eyebrows = 'eyebrows',
  haircut = 'heircut',
  // beard = 'beard',
  blend_data = 'blendData',
  skin = 'skin',
  // cheek = 'cheek',
  // lip = 'lip',
  // jaw = 'jaw',
  // neck = 'neck',
  // chin = 'chin',
  clothe = 'clothe',
}

export type TPlayerSex = 'male' | 'female';

export type TClotheConfig = Record<TPlayerSex, CharacterCreationData['clothe']>;

export interface ICamera {
  camera: number;
  maxZ: number;
  minZ: number;
  zpos: number;
  type: (typeof cameraTypes)[keyof typeof cameraTypes];
}
