import { CharacterCategoryType } from '@client/modules/characterEdit/types';
import { CharacterCreationData } from './characterEdit.inter';
import { clotheRoutes, hairRoutes, routes } from './characterEdit.const';

export type TITem = {
  key: string;
  value: number;
};

type creatingData<K extends keyof CharacterCreationData> = CharacterCreationData[K];

type Writeable<T> = { -readonly [P in keyof T]: T[P] };

export type CharacterCreationObject = Writeable<CharacterCreationObjectReadonly>;

type CharacterCreationObjectReadonly = {
  [K in keyof typeof CharacterCategoryType]: creatingData<K>;
};

export type characterLocation = keyof typeof routes | 'gen' | null;
export type characterRoutes = '0' | '1' | keyof typeof hairRoutes | keyof typeof clotheRoutes | null;
