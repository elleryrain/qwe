import { EItemType } from "@shared/inventory/inventory.const";
import { CharacterUIService } from "./character-ui.service";
import { CharacterCreationObject } from "@shared/characterEdit/characterEdit.type";
import { tcpClient } from "@server/modules/tcp";
import { AuthTopics } from "@messages/topics";
import { CharacterSubmitData } from "@shared/characterEdit/characterEdit.inter";
import { CharacterSpawnService } from "./character-spawn.service";
import { PlayerFabric } from "../player.fabric";
import { PlayersService } from "../players.service";
export class CharacterService {
  static loadCharacterEdit(player: IPlayer) {
    cefDispatchServer(player.player, "Router/newLocation", "personal");
    console.log(player);
    CharacterUIService.sendCharEditConfigToPlayer(player);
  }

  static async characterSaveData(player: IPlayer, data: CharacterSubmitData) {
    try {
      const clothe = data.clothe;
      const username = data.first_name + "_" + data.last_name;
      console.log("PLAYER BLYA:", player);
      console.log("sessionData: ", player.authSessionData);
      const { promocode } = player.authSessionData;

      const payloadDataToCreateAccount = {
        email: player.email,
        password: player.authSessionData.password,
        confirmPassword: player.authSessionData.confirmPassword,
        socialId: player.player.rgscId,
        hwid: "",
      };

      console.log(payloadDataToCreateAccount);

      const account = await tcpClient.request(
        AuthTopics.createAccount,
        payloadDataToCreateAccount
      );

      if (!account || !account?.id || !account?.email) {
        player.player.kick(
          "Ошибка при создании персонажа, пожалуйста попробуйте позже"
        );
        return false;
      }

      player.authSessionData = null;
      const person = await tcpClient.request(AuthTopics.getPersonByAccountId, {
        accountId: account.id,
      });
      if (!person || !person?.id || !person?.static_id) {
        player.player.kick(
          "Ошибка при создании персонажа, пожалуйста попробуйте позже"
        );
        return false;
      }
      player.staticId = person.static_id;

      player.personId = person.id;

      player.accountId = account.id;

      await tcpClient.request(AuthTopics.savePersonData, {
        staticId: player.staticId,
        age: data.age,
        username: username,
      });

      // if (promocode) {
      //   await PromoCodesServices.activatePromoCode(player, promocode);
      // }

      // await savePlayerAppearance(player, data);

      await CharacterSpawnService.loadGamePlayer(player, person);

      // Object.values(clothe).forEach((item: keyof typeof EItemType) => {
      //   const cell = player.inventoryEngine.putItemInCell(item, 1);
      //   console.log("cell after putting item in inv:", cell);

      //   player.inventoryEngine.setPersonItem(cell);
      // });
      return true;
    } catch (error) {
      // player.showNotify([
      //   {
      //     description: `Произошла непредвиденная ошибка при сохранении персонажа`,
      //     id: `saveCharDataError|${uuid()}`,
      //     infoType: "error",
      //     timeout: 4000,
      //     title: "Ошибка",
      //   },
      // ]);

      console.error(error);
      return false;
    }
  }
}
