import { distance2d } from "@client/utils";
import { DrawTagService } from "./services/draw-tag.service";

export class NameTagsManager {
  private interval: number | null = null;
  private checkInterval: number | null = null;

  private drawPlayer: PlayerMp[] = [];

  constructor() {
    // RageMP: mp.setInterval, mp.players.local
    mp.events.add("render", () => {
      this.drawNameTags();
    });
    if (!this.checkInterval) {
      this.checkInterval = setInterval(this.setPlayersToDraw.bind(this), 350);
    }
  }

  public setPlayersToDraw() {
    const localPlayer = mp.players.local;
    const drawDist = Number(localPlayer.getVariable("DRAWDISTANCE"));
    const checkWalls = localPlayer.getVariable("ADMIN_CHECKWALLS");

    const drawPlayers: PlayerMp[] = [];
    mp.players.forEachInStreamRange((player: PlayerMp) => {
      if (
        !player ||
        player.handle === localPlayer.handle ||
        !player.getVariable("visible")
      )
        return;

      const dist = distance2d(player.position, localPlayer.position);
      // mp.console.logInfo(`dist: ${dist}`);
      if (dist > drawDist) return;
      // mp.console.logInfo(`player ${checkWalls}`);
      if (checkWalls) {
        drawPlayers.push(player);
        return;
      }

      const targetPos = new mp.Vector3(
        player.position.x,
        player.position.y,
        player.position.z + 1.0
      );
      mp.console.logInfo(`targetPos: ${JSON.stringify(targetPos, null, 2)}`);
      const camPos = mp.game.cam.getGameplayCoord();
      const raycast = mp.raycasting.testPointToPoint(camPos, targetPos, [
        localPlayer,
      ]);
      // mp.console.logInfo(`raycast ${JSON.stringify(raycast, null, 2)}`);

      if (
        raycast &&
        raycast.entity &&
        (raycast.entity as EntityMp).handle !== player.handle
      )
        return;

      drawPlayers.push(player);
    });

    this.drawPlayer = [...drawPlayers];
  }

  public drawNameTags() {
    const localPlayer = mp.players.local;
    const drawDist = Number(localPlayer.getVariable("DRAWDISTANCE"));
    const isAdmin = Boolean(localPlayer.getVariable("ADMIN"));
    const buddiesStaticId = localPlayer.getVariable("buddiesStaticId") ?? [];
    const fractionStaticId = localPlayer.getVariable("fractionStaticId") ?? [];

    this.drawPlayer.forEach((player: PlayerMp) => {
      if (!mp.players.exists(player)) return;
      // mp.console.logInfo(
      //   `drawPlayer ${player.remoteId} ${JSON.stringify(mp.players.local.position)} || ${JSON.stringify(player.getWorldPositionOfBone(98))} ${player.getVariable("NAME")}`
      // );

      // mp.console.logInfo(
      //   `player id ${player.id} ${player.handle} ${player.getVariable("visible")}`
      // );

      const dist = distance2d(player.position, localPlayer.position);
      const staticId = player.getVariable("staticId") ?? "";
      const isAdminPlayer = Boolean(player.getVariable("ADMIN"));
      const isMask = Boolean(player.getVariable("isMask"));

      let isKnown: boolean;
      if (isAdmin) {
        isKnown = true;
      } else if (isMask) {
        isKnown = false;
      } else if (
        Array.isArray(buddiesStaticId) &&
        buddiesStaticId.includes(staticId)
      ) {
        isKnown = true;
      } else if (
        Array.isArray(fractionStaticId) &&
        fractionStaticId.includes(staticId)
      ) {
        isKnown = true;
      } else {
        isKnown = false;
      }
      //ТЕСТ
      isKnown = true;
      DrawTagService.calculateTag(player, dist, drawDist, isKnown);
    });
  }
}

(() => {
  new NameTagsManager();
})();
