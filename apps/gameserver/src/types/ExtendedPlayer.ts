declare global {
  type IPlayer = {
    player: PlayerMp;
    id: number;
    health: number;
    hunger: number;
    email: string;
    login: string;
    staticId: string;
    playerName: string;
    accountId: number;
    personId: number;
    showNotify: (...args: any[]) => void;
    authSessionData: {
      email: string;
      password: string;
      confirmPassword: string;
      promocode: string;
    };
  };
}

export {};
