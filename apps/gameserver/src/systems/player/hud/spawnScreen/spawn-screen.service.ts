import { GlobalNamespace } from "@shared/global/global";

export class SpawnScreenService {
  static async selectedPlace(player: IPlayer, place: string) {
    // player.setStreamSyncedMeta("staticId", player.staticId);

    // ModalsService.closeModal(player);

    if (place === "auto_station") {
      SpawnScreenService.defaultAutoStationSpawn(player);
    } else if (place === "auto_station_dev") {
      SpawnScreenService.defaultAutoStationSpawnDevServer(player);
    } else if (place === "spawn") {
      // SpawnScreenService.lastSpawn(player);
    } else if (place === "home") {
      // const houses = HousesService.getPlayerHouses(player.personId);
      // if (!houses[0]) {
      //   player.showNotify([
      //     {
      //       id: uuid(),
      //       infoType: "error",
      //       title: "Появление",
      //       description: "Вы не можете появиться дома",
      //       timeout: 4000,
      //     },
      //   ]);
      //   return;
      // }
      // SpawnScreenService.houseSpawn(player, houses[0].id);
    }
  }

  static setSpawnScreenPlaces(player: IPlayer) {
    const places = [
      {
        place: "Автовокзал",
        placeIcon: "bus.svg",
        emitId: "auto_station",
      },
    ];
    // if (player.last_position) {
    //   places.push({
    //     place: "Место выхода",
    //     placeIcon: "aim.svg",
    //     emitId: "spawn",
    //   });
    // }
    // const houses = HousesService.getPlayerHouses(player.personId);
    // if (houses.length > 0) {
    //   places.push({
    //     place: "Дом",
    //     placeIcon: "home.svg",
    //     emitId: "home",
    //   });
    // }
    cefDispatchServer(player.player, "SpawnScreen/places", places);
  }

  static setSpawnScreen(player: IPlayer) {
    // altServer.emitClient(player, "setCamFrozen", false);

    // altServer.emitClient(player, "createSpawnScreenCam");

    // player.setCursor(true)
    cefDispatchServer(player.player, "Router/newLocation", "spawn");

    SpawnScreenService.setSpawnScreenPlaces(player);
  }

  //#region LOGIC

  // SPAWNS

  static async spawnSetup(player: IPlayer) {
    try {
      player.player.dimension = 0;

      // player.removeConstrains();

      cefDispatchServer(player.player, "Router/newLocation", "hud");

      // altServer.emitClient(player, "spawnPlayerUnfreez");

      // player.setCursor(false);

      // altServer.emitClient(player, "destoryAllCams");

      // altServer.emitClient(player, "displayRadar", true);

      // player.blockKeyboard(false);

      // player.disableGameControls(false);

      player.player.clearDecorations();

      // player.clearTasks();

      // player.updateChatTypes();

      // playerHud.loadVital(player);

      // playerHud.loadMoney(player);

      cefDispatchServer(player.player, "Global/staticId", player.staticId);

      // await player.loadArea();

      // player.inventoryEngine.updatePersonCells();

      // playerHud.loadStartup(player);
    } catch (error) {
      console.error(
        `❌ | character/character.service.ts | spawnSetup | error: ${error}`
      );
    }
  }

  // static lastSpawn(player: IPlayer) {
  //   SpawnScreenService.spawnSetup(player);
  //   const house = HousesService.checkPosInHouse(player.last_position);
  //   if (house) {
  //     house.enter(player);
  //     return;
  //   }
  //   player.pos = new Vector3(
  //     player.last_position.x,
  //     player.last_position.y,
  //     player.last_position.z
  //   );
  // }

  static async defaultAutoStationSpawn(player: IPlayer) {
    player.player.position = GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN;

    // player.player.heading = GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN_ROT;

    // altServer.emitClient(
    //   player,
    //   "setCamHeading",
    //   GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN_ROT.z
    // );

    SpawnScreenService.spawnSetup(player);
  }

  static async defaultAutoStationSpawnDevServer(player: IPlayer) {
    player.player.position =
      GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN_DEV_SERVER;

    // player.player.heading =
    //   GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN_ROT_DEV_SERVER;

    // altServer.emitClient(
    //   player,
    //   "setCamHeading",
    //   GlobalNamespace.GLOBAL_DEFAULT_AUTO_SPAWN_ROT_DEV_SERVER.z
    // );

    // await altServer.Utils.wait(100);

    SpawnScreenService.spawnSetup(player);
  }

  // static houseSpawn(player: IPlayer, homeId: number) {
  //   const house = HousesService.houses.get(homeId);
  //   if (!house) return;
  //   SpawnScreenService.spawnSetup(player);

  //   house.enter(player);
  // }

  // static spawnInJail(player: IPlayer) {
  //   SpawnScreenService.spawnSetup(player);

  //   JailService.goToJail(player);
  // }
}
