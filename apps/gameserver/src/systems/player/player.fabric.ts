import { ExtendedPlayer, IExtendedPlayerData } from "./extended-player";

export class PlayerFabric {
  static create(player: PlayerMp, data?: Partial<IPlayer>): ExtendedPlayer {
    const extendedPlayer = new ExtendedPlayer(player);
    extendedPlayer.email = data?.email;
    extendedPlayer.health = data?.health;
    extendedPlayer.staticId = data?.staticId ?? "00";
    extendedPlayer.playerName = "Дима_Греков";

    return extendedPlayer;
  }
}
