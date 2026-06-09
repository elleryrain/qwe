import { EItemType } from "@shared/inventory/inventory.const";

export interface CharacterCreationData {
  haircut: IHaircut;
  blend_data: IBlendData;
  face: IFace;
  skin: ISkin;
  clothe: {
    top: (typeof EItemType)[keyof typeof EItemType];
    down: (typeof EItemType)[keyof typeof EItemType];
    shoes: (typeof EItemType)[keyof typeof EItemType];
  };
}

export interface CharacterBarberData
  extends Omit<CharacterCreationData, "clothe" | "blend_data" | "skin"> {}

export interface CharacterAppearanceData
  extends Omit<CharacterCreationData, "clothe"> {}

export interface CharacterSubmitData extends CharacterCreationData {
  age: number;
  first_name: string;
  last_name: string;
}

export interface IFace {
  noseWidth: number; // -1 - 1
  noseTip: number; // -1 - 1
  nosePeak: number; // -1 - 1
  noseLength: number; // -1 - 1
  noseBoneTwist: number; // -1 - 1
  noseBoneCurveness: number; // -1 - 1
  eyeBrowsX: number;
  eyeBrowsZ: number;
  cheekBones: number;
  cheekSizeBones: number;
  cheekWidthBones: number;
  lipThick: number;
  jawWidth: number;
  jawShape: number;
  neckWidth: number;
  chinBone: number;
  chinLen: number;
  chinShape: number;
  chinHole: number;

  eyeColor: number;
  eyeWide: number;
  eyeBrowsType: number;
  eyeBrowsTint: number;
  beardType: number;
  beardTint: number;
}

export interface IHaircut {
  type: number;
  color: number;
  hightlight: number;
}

export interface IBlendData {
  shapeFirstId: number;
  shapeSecondId: number;
  skinId: number;
  shapemix: number;
  skinmix: number;
  sex: "male" | "female" | null;
}

export interface ISkin {
  sundamage: number;
  blemishes: number;
  ageing: number;
  makeup: number;
  blush: number;
  complexion: number;
  lipstick: number;
  skinattach: number;
  color: number;
}

export interface IClothe {
  top: number;
  down: number;
  shoes: number;
}

