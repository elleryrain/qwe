export interface IAmmoData {
  clip: number;
  ammo: number;
}

export interface IWeaponObjectAttachData {
  model: string;
  playerId: number;
  modelHash: string;
  boneIndex: number;
  xPos: number;
  yPos: number;
  zPos: number;
  xRot: number;
  yRot: number;
  zRot: number;
}

export interface IWeaponAttachSlotOnServer extends IWeaponObjectAttachData {
  isUsed: boolean;
}

export interface IWeaponAttachStreamer {
  meta: IWeaponObjectAttachData;
  gameObject?: any;
}
