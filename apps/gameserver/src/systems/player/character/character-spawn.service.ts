import { SpawnScreenService } from "../hud/spawnScreen/spawn-screen.service";
import { CharacterService } from "./character.service";

export class CharacterSpawnService {
  static async loadGamePlayer(player: IPlayer, person: Person) {
    try {
      // await CharacterService.loadPlayerStartup(player, person);

      // // Voiced.setPlayerDefaultChannels(player);

      // const bannsRecord = await AdminRepository.checkBanPlayer(player);
      // if (bannsRecord) {
      //   player.player.kick(
      //     `Вы забаненны на сервере до ${bannsRecord.release_at.toString()}`
      //   );
      //   return;
      // }

      // const jail = await JailRepository.getJailByPersonId(player);
      // if (jail) {
      //   SpawnScreenService.spawnInJail(player);
      // } else {
      //   SpawnScreenService.setSpawnScreen(player);
      // }

      SpawnScreenService.setSpawnScreen(player);

      // if (!jail && !bannsRecord) {
      //   const allWarns = await AdminRepository.getAllWarnsForWeek(player);
      //   if (allWarns.length >= 3) {
      //     const lastWarn = allWarns.sort(
      //       (a, b) => a.created_at.getTime() - b.created_at.getTime()
      //     )[0];
      //     const admin = await AdminRepository.getAdminById(lastWarn?.admin_id);
      //     AdminRepository.banPlayer(
      //       admin,
      //       player,
      //       GlobalNamespace.GLOBAL_VARIABLES["jaildays|warns"] || 10,
      //       "Больше 3 наруений"
      //     );

      //     player.player.kick("Вы забанены на сервере");
      //     return;
      //   }
      // }

      // const [playerBuddies, fraction] = await Promise.all([
      //   PersonBuddiesService.loadBuddies(player),
      //   FractionsService.getPlayerFraction(player),
      //   InventoryEngine.loadInventoryFromDbToPlayer(player),
      //   CarsManager.loadCarsListFromDBToPlayer(player),
      //   CharacterService.startupAppearanceCharacter(player),
      //   CharacterService.loadGameAssets(player),
      // ]);
      // const actualPerson = await getPersonByStaticId(player.staticId);

      // player.setSyncedMeta("buddiesStaticId", playerBuddies);

      // player.setSyncedMeta(
      //   SyncedMetaNamespace.SyncedMetaKeys.callState,
      //   SyncedMetaNamespace.CallStatus.Idle
      // );

      // player.setSyncedMeta(
      //   SyncedMetaNamespace.SyncedMetaKeys.staticId,
      //   person.static_id
      // );

      // console.log("person.username: ", actualPerson.username);

      // player.setSyncedMeta("NAME", actualPerson.username);

      // player.setSyncedMeta("staticId", player.staticId);
      // if (fraction) {
      //   const fractionsPlayers =
      //     await FractionsRepository.getAllFractionPlayers(fraction.id);
      //   player.setSyncedMeta(
      //     "fractionStaticId",
      //     fractionsPlayers.map((p) => p.person.static_id)
      //   );
      // } else {
      //   player.setSyncedMeta("fractionStaticId", []);
      // }
    } catch (error) {
      console.error(
        `❌ | character/character.service.ts | loadPlayerToSpawnScreen | error: ${error}`
      );
    }
  }
}
