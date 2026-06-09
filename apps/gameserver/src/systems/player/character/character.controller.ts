import { CharacterEditEvents } from "@shared/characterEdit/characterEdit.const";
import { CharacterService } from "./character.service";
import { serverRPC } from "@server/modules/rpc";

export class CharacterController {
  constructor() {
    // mp.events.add(
    //   CharacterEditEvents.characterSetAppearence,
    //   CharacterService.setAppearanceData
    // );
    // serverRPC.register(CharacterEditEvents.characterCreationSave, () => {
    //   CharacterService.characterSaveData();
    // });
    cefEventsOn("Personal/submitPlayer", async (player: IPlayer, data) => {
      await CharacterService.characterSaveData(player, {
        age: data.Age,
        last_name: data.LastName,
        first_name: data.FirstName,
      });
    });
  }
}

(() => {
  new CharacterController();
})();
