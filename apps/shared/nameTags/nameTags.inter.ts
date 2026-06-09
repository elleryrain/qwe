export interface INameTag {
  targetPlayer: Player;
  drawDistance: number;
  tick: number | null;
}

export interface INameTagsConfig {
  showNameTags: boolean;
  hideNametagsInVehicle: boolean;
  showBarsOnAim: boolean;
  drawDistance: number;
}
