import {
  charMaleConfig,
  genList,
} from "@shared/characterEdit/characterEdit.config";

export class CharacterUIService {
  static sendCharEditConfigToPlayer(player: IPlayer) {
    cefDispatchServer(player.player, "Personal/routeConfig", {
      routes: charMaleConfig.routes,
      names: charMaleConfig.names,
      images: charMaleConfig.images,
    });

    console.log(
      "JSON SIZE: ",
      JSON.stringify({
        routes: charMaleConfig.routes,
        names: charMaleConfig.names,
        images: charMaleConfig.images,
        schemas: {
          clothe: charMaleConfig.schemas.clothe,
          face: charMaleConfig.schemas.face,
          hair: charMaleConfig.schemas.hair,
        },
      }).length
    );
    cefDispatchServer(
      player.player,
      "Personal/genList",
      [...genList].reverse()
    );

    cefDispatchServer(player.player, "Personal/genHint", {
      buttonHints: [
        {
          imagesList: ["hint_left", "hint_right", "mouse"],
          hintText: "Вращать камеру",
        },
      ],
      isExitButton: false,
      isMoneyHint: false,
      isRotateCamera: true,
    });
  }
}
