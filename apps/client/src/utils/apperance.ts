export namespace AppearanceUpdaterNamespace {
  /**
   * Обновляет состав головы игрока (face blend)
   * @param shapeFirstId id первого shape
   * @param shapeSecondId id второго shape
   * @param shapeMix смешивание features [0.0 - 1.0]
   * @param skinMix смешивание skin [0.0 - 1.0]
   */
  export function updateHeadBlendData(
    shapeFirstId: number,
    shapeSecondId: number,
    shapeMix: number,
    skinMix: number
  ) {
    mp.players.local.setHeadBlendData(
      shapeFirstId, // first shape
      shapeSecondId, // second shape
      0, // third shape (обычно 0)
      shapeFirstId,
      shapeSecondId,
      0, // third skin (обычно 0)
      shapeMix, // shape mix (float 0.0 - 1.0)
      skinMix, // skin mix (float 0.0 - 1.0)
      0.0, // third mix
      false // isParent
    );
  }
  // Убедись, что mp.* - глобальный RageMP клиентский объект

  export function updateEyes(eyeColor: number, eyeWide: number) {
    mp.players.local.setEyeColor(eyeColor);
    mp.players.local.setFaceFeature(11, eyeWide);
  }

  export function updateLips(lipThick: number) {
    mp.players.local.setFaceFeature(12, lipThick);
  }

  export function updateJaw(jawWidth: number, jawShape: number) {
    mp.players.local.setFaceFeature(13, jawWidth);
    mp.players.local.setFaceFeature(14, jawShape);
  }

  export function updateChin(
    chinBone: number,
    chinLen: number,
    chinShape: number,
    chinHole: number
  ) {
    mp.players.local.setFaceFeature(15, chinBone);
    mp.players.local.setFaceFeature(16, chinLen);
    mp.players.local.setFaceFeature(17, chinShape);
    mp.players.local.setFaceFeature(18, chinHole);
  }

  export function updateNeck(neckWidth: number) {
    mp.players.local.setFaceFeature(19, neckWidth);
  }

  export function updateNose(
    noseWidth: number,
    nosePeak: number,
    noseLength: number,
    noseBoneCurveness: number,
    noseTip: number,
    noseBoneTwist: number
  ) {
    mp.players.local.setFaceFeature(0, noseWidth);
    mp.players.local.setFaceFeature(1, nosePeak);
    mp.players.local.setFaceFeature(2, noseLength);
    mp.players.local.setFaceFeature(3, noseBoneCurveness);
    mp.players.local.setFaceFeature(4, noseTip);
    mp.players.local.setFaceFeature(5, noseBoneTwist);
  }

  export function updateEyebrows(
    eyeBrowsX: number,
    eyeBrowsZ: number,
    eyeBrowsType: number,
    eyeBrowsTint: number
  ) {
    mp.players.local.setFaceFeature(6, eyeBrowsX);
    mp.players.local.setFaceFeature(7, eyeBrowsZ);
    mp.players.local.setHeadOverlay(2, eyeBrowsType, 1.0, 0, eyeBrowsTint); // Head overlay for eyebrows
  }

  export function updateEyebrowsType(
    eyeBrowsType: number,
    eyeBrowsTint: number
  ) {
    mp.players.local.setHeadOverlay(2, eyeBrowsType, 1.0, 0, eyeBrowsTint);
  }

  export function updateCheek(
    cheekBones: number,
    cheekSizeBones: number,
    cheekWidthBones: number
  ) {
    mp.players.local.setFaceFeature(8, cheekBones);
    mp.players.local.setFaceFeature(9, cheekSizeBones);
    mp.players.local.setFaceFeature(10, cheekWidthBones);
  }

  export function updateHaircut(
    type: number,
    color: number,
    highlight: number
  ) {
    mp.players.local.setHairColor(color, highlight);
  }

  export function updateBeard(beardType: number, beardTint: number) {
    mp.players.local.setHeadOverlay(1, beardType, 1.0, 0, beardTint);
  }

  export function disableBeard() {
    mp.players.local.setHeadOverlay(1, 255, 1.0, 0, 0);
  }

  export function updateSkinAttach(
    blemishes: number,
    blush: number,
    ageing: number,
    sundamage: number,
    skinattach: number,
    color1: number,
    color2: number
  ) {
    mp.players.local.setHeadOverlay(0, blemishes, 1.0, 0, 0); // blemishes
    mp.players.local.setHeadOverlay(5, blush, 1.0, 0, color1); // blush
    mp.players.local.setHeadOverlay(3, ageing, 1.0, 0, 0); // ageing
    mp.players.local.setHeadOverlay(7, sundamage, 1.0, 0, 0); // sundamage
    mp.players.local.setHeadOverlay(9, skinattach, 1.0, 0, color2); // skinattach
    mp.players.local.setHeadOverlay(4, 255, 1.0, 0, 0);
    mp.players.local.setHeadOverlay(8, 255, 1.0, 0, 0);
  }
}
