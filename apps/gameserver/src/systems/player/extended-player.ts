export interface IExtendedPlayerData {}

export class ExtendedPlayer implements IPlayer {
  player: PlayerMp;
  id: number;
  health: number;
  hunger: number;
  email: string;
  staticId: string;
  playerName: string;
  login: string;
  accountId: number;
  personId: number;
  authSessionData: {
    email: string;
    password: string;
    confirmPassword: string;
    promocode: string;
  };

  constructor(player: PlayerMp) {
    this.player = player;
    this.id = player.id;
  }
}
