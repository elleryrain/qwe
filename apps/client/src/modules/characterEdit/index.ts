import {
  CharacterCreationObject,
  characterLocation,
  characterRoutes,
} from "@shared/characterEdit/characterEdit.type";

import { AnimationEnums, AnimationEvents } from "@shared/animations/anim.enums";
import { mainWebview } from "@client/utils/webview";
import {
  defaultClothe,
  hairRoutesToConfig,
  hairRoutesToConfigEmits,
} from "./config";
import {
  charMaleConfig,
  charFemaleConfing,
  hairColorConfig,
  eyeColorsConfig,
  genList,
} from "@shared/characterEdit/characterEdit.config";

import { controlCharActionsEvents } from "@shared/controlCharActions/controlCharActions.events";

import { EControlActions } from "@shared/controlCharActions/controlCharActions.config";
import { spawnScreenEvents } from "@shared/spawnScrreen/spawnScreen.events";
import { EItemType } from "@shared/inventory/inventory.const";
import { AppearanceUpdaterNamespace } from "@client/utils/apperance";
import { routes } from "@shared/characterEdit/characterEdit.const";

export class CharacterEdit {
  private localSchema = JSON.parse(JSON.stringify(charMaleConfig));
  private location: characterLocation = "gen";
  private route: characterRoutes = null;
  private characterAppearanceData: CharacterCreationObject = {
    haircut: {
      type: 0,
      color: 0,
      hightlight: 0,
    },
    blend_data: {
      shapeFirstId: 0,
      shapeSecondId: 0,
      skinId: 0,
      shapemix: 0.5,
      skinmix: 0,
      sex: "male",
    },
    face: {
      noseWidth: 0,
      nosePeak: 0,
      noseLength: 0,
      noseBoneCurveness: 0,
      noseTip: 0,
      noseBoneTwist: 0,
      eyeBrowsX: 0,
      eyeBrowsZ: 0,
      eyeBrowsType: 0,
      eyeBrowsTint: 0,
      eyeColor: 0,
      eyeWide: 0,
      beardType: 0,
      beardTint: 0,
      cheekBones: 0,
      cheekSizeBones: 0,
      cheekWidthBones: 0,
      lipThick: 0,
      jawWidth: 0,
      jawShape: 0,
      neckWidth: 0,
      chinBone: 0,
      chinLen: 0,
      chinShape: 0,
      chinHole: 0,
    },
    skin: {
      sundamage: 255,
      blemishes: 255,
      ageing: 255,
      makeup: 255,
      blush: 255,
      complexion: 255,
      lipstick: 255,
      skinattach: 255,
      color: 40,
    },
    clothe: {
      top: EItemType.standartMaleTop1,
      down: EItemType.standartMaleDown1,
      shoes: EItemType.standartMaleBoot1,
    },
  };

  constructor() {
    mp.console.logInfo("CharacterEdit initialized");
    mp.events.add("Personal/changeGen", (gen) => {
      if (gen === 0) {
        cefDispatchClient("Personal/genList", [...genList].reverse());
      } else if (gen === 1) {
        cefDispatchClient("Personal/genList", [...genList]);
      }
    });

    mp.events.add("Personal/changeGenCard", ({ emitId, gen }) => {
      mp.console.logInfo(`Personal/changeGenCard|${emitId} ${gen}`);

      try {
        if (gen === 0) {
          this.characterAppearanceData.blend_data.shapeFirstId = +emitId;
        } else if (gen === 1) {
          this.characterAppearanceData.blend_data.shapeSecondId = +emitId;
        }
        this.updatePedAppearance();
      } catch (error) {
        console.error(
          "index.ts",
          " : Personal/changeGenCard : Error ❌ : ",
          error
        );
      }
    });
    mp.events.add("Personal/changeSimilarity", (similarIndex) => {
      try {
        this.characterAppearanceData.blend_data.shapemix = similarIndex / 100;

        this.updatePedAppearance();
      } catch (error) {
        console.error(
          "index.ts",
          " : Personal/changeSimilarity : Error ❌ : ",
          error
        );
      }
    });

    mp.events.add("Personal/changeSkin", (skinId) => {
      this.characterAppearanceData.blend_data.skinmix = skinId / 100;

      this.updatePedAppearance();
    });
    mp.events.add("Router/personalLocation", (route: keyof typeof routes) => {
      this.location = route;
      // if (this.location === "hair") {
      //   this.route = "Волосы";
      // }

      cefDispatchClient("Router/personalLocation", route);

      const routeSchema = charMaleConfig.schemas[route];
      mp.console.logInfo(JSON.stringify(routeSchema, null, 2));
      cefDispatchClient("Personal/personRouteSchema", routeSchema);
      // if (this.camera) {
      //   this.setCamPosition();
      // }
    });
  }

  public async updatePedAppearance(): Promise<void> {
    // Очищаем кровь и декорации
    mp.players.local.clearBloodDamage();
    mp.players.local.clearDecorations();

    // Загружаем правильную модель
    if (this.characterAppearanceData.blend_data.sex === "male") {
      mp.players.local.model = mp.game.joaat("mp_m_freemode_01");
    } else {
      mp.players.local.model = mp.game.joaat("mp_f_freemode_01");
    }

    // Применяем head blend
    AppearanceUpdaterNamespace.updateHeadBlendData(
      this.characterAppearanceData.blend_data.shapeFirstId,
      this.characterAppearanceData.blend_data.shapeSecondId,
      this.characterAppearanceData.blend_data.shapemix,
      this.characterAppearanceData.blend_data.skinmix
    );
    AppearanceUpdaterNamespace.updateEyes(
      +this.characterAppearanceData.face.eyeColor,
      +this.characterAppearanceData.face.eyeWide
    );

    //Lips
    AppearanceUpdaterNamespace.updateLips(
      +this.characterAppearanceData.face.lipThick
    );

    // Jaw
    AppearanceUpdaterNamespace.updateJaw(
      +this.characterAppearanceData.face.jawWidth,
      +this.characterAppearanceData.face.jawShape
    );

    //Chin
    AppearanceUpdaterNamespace.updateChin(
      +this.characterAppearanceData.face.chinBone,
      +this.characterAppearanceData.face.chinLen,
      +this.characterAppearanceData.face.chinShape,
      +this.characterAppearanceData.face.chinHole
    );

    // Neck
    AppearanceUpdaterNamespace.updateNeck(
      +this.characterAppearanceData.face.neckWidth
    );

    // Nose
    AppearanceUpdaterNamespace.updateNose(
      +this.characterAppearanceData.face.noseWidth,
      +this.characterAppearanceData.face.nosePeak,
      +this.characterAppearanceData.face.noseLength,
      +this.characterAppearanceData.face.noseBoneCurveness,
      +this.characterAppearanceData.face.noseTip,
      +this.characterAppearanceData.face.noseBoneTwist
    );

    // Eyebrows
    AppearanceUpdaterNamespace.updateEyebrows(
      +this.characterAppearanceData.face.eyeBrowsX,
      +this.characterAppearanceData.face.eyeBrowsZ,
      +this.characterAppearanceData.face.eyeBrowsType,
      +this.characterAppearanceData.face.eyeBrowsTint
    );

    // Cheek
    AppearanceUpdaterNamespace.updateCheek(
      +this.characterAppearanceData.face.cheekBones,
      +this.characterAppearanceData.face.cheekSizeBones,
      +this.characterAppearanceData.face.cheekWidthBones
    );

    // Haircut
    AppearanceUpdaterNamespace.updateHaircut(
      +this.characterAppearanceData.haircut.type,
      +this.characterAppearanceData.haircut.color,
      +this.characterAppearanceData.haircut.hightlight
    );
    // Beard
    if (this.characterAppearanceData.blend_data.sex === "female") {
      AppearanceUpdaterNamespace.disableBeard();
    } else {
      AppearanceUpdaterNamespace.updateBeard(
        +this.characterAppearanceData.face.beardType,
        +this.characterAppearanceData.face.beardTint
      );
    }
    // Skin attach
    AppearanceUpdaterNamespace.updateSkinAttach(
      +this.characterAppearanceData.skin.blemishes,
      +this.characterAppearanceData.skin.blush,
      +this.characterAppearanceData.skin.ageing,
      +this.characterAppearanceData.skin.sundamage,
      +this.characterAppearanceData.skin.skinattach,
      +this.characterAppearanceData.skin.color,
      +this.characterAppearanceData.skin.color
    );
  }
}

(() => {
  new CharacterEdit();
})();

