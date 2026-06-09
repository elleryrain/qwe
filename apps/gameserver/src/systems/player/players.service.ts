import { ExtendedPlayer } from "./extended-player";
import { PlayerFabric } from "./player.fabric";

export class PlayersService {
  static players: Map<PlayerMp["id"], ExtendedPlayer> = new Map();

  static createPlayer(player: PlayerMp) {
    const extendedPlayer = PlayerFabric.create(player);
    this.players.set(player.id, extendedPlayer);
    return extendedPlayer;
  }
}
