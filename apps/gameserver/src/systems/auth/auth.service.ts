import { HashGenerator } from "@server/modules/hash";
import { CharacterService } from "../player/character/character.service";
import { authFlows, authPages } from "@shared/auth/auth.config";
import { TRegData } from "@eventsType/Auth";
import { MailerService } from "@server/modules/mailer/mailer.service";
import { debounceFor } from "@server/utils";
import { tcpClient } from "@server/modules/tcp";
import { AuthTopics, PromocodeTopics } from "@messages/topics";
export class AuthService {
  public code = "";
  public email: string;
  public password: string;
  public confirmPassword: string;
  public errors: { type: string; text: string }[] = [];
  public lock = false;
  public promoCode: string;
  public flow: keyof typeof authFlows;
  public step = 0;

  constructor(player: IPlayer, flow: keyof typeof authFlows) {
    this.flow = flow;

    AuthService.authSessions.set(player.id, this);
  }

  static authSessions: Map<IPlayer["id"], AuthService> = new Map();

  static authFinish = {
    ["authRegFlow"]: async (player: IPlayer) => {
      const session = AuthService.authSessions.get(player.id);

      player.email = session.email;

      player.authSessionData = {
        email: session.email,
        password: session.password,
        confirmPassword: session.confirmPassword,
        promocode: session.promoCode,
      };
      console.log("Data saved");
      console.log(player);
      CharacterService.loadCharacterEdit(player);
      return true;
    },

    // ["authPwdRestFlow"]: async (player: IPlayer) => {
    //   const session = AuthService.authSessions.get(player.id);
    //   if (!session) {
    //     return false;
    //   }
    //   const account = await getAccountByEmail(session.email);
    //   if (!account) {
    //     return false;
    //   }
    //   account.password = HashGenerator.hashPassword(session.password);

    //   await saveAccountData(account);
    //   const person = await getPersonByAccountId(account.id);
    //   player.email = account.email;

    //   // CharacterService.loadGamePlayer(player, person);
    //   return true;
    // },
  };

  static async authRegistration(player: IPlayer, payload: TRegData) {
    try {
      let session =
        AuthService.authSessions.get(player.id) ??
        new AuthService(player, "authRegFlow");

      if (session.step !== 0) {
        session = new AuthService(player, "authRegFlow");
      }
      if (session.lock === true)
        throw new Error("Сессия отсутствует или заблокирована");
      session.lock = true;

      session.errors = [];

      cefDispatchServer(player.player, "Auth/errors", session.errors);
      const { email, password, confirmPassword } = payload;

      if (!payload.email) {
        session.errors.push({
          type: "email",
          text: "Почта обязательна к заполнению",
        });

        cefDispatchServer(player.player, "Auth/errors", session.errors);
      }
      if (!payload.password) {
        session.errors.push({
          type: "password",
          text: "Пароль обязателен к заполнению",
        });

        cefDispatchServer(player.player, "Auth/errors", session.errors);
      }
      if (!payload.confirmPassword) {
        session.errors.push({
          type: "confirmPassword",
          text: "Подтверждение пароля обязательно к заполнению",
        });

        cefDispatchServer(player.player, "Auth/errors", session.errors);
      }
      if (payload.confirmPassword !== payload.password) {
        session.errors.push({
          type: "confirmPassword",
          text: "Пароли не совпадают",
        });

        cefDispatchServer(player.player, "Auth/errors", session.errors);
      }

      const result = await AuthService.checkAccount(player, email, () => {
        session.lock = false;
      });
      console.log(payload);
      if (session.errors.length > 0 || !result) {
        session.email = "";

        session.password = "";

        session.confirmPassword = "";

        session.lock = false;

        throw new Error("Ошибка проверки аккаунта");
      }

      session.email = email;

      session.password = password;

      session.confirmPassword = confirmPassword;

      await AuthService.sendActivationCode(player, false);

      session.lock = false;

      session.nextPage(player);
    } catch (error) {
      console.error(`❌ | <file> | <name> | error: ${error}`);
    }
  }

  public async nextPage(player: IPlayer) {
    const nextPage = authFlows[this.flow][this.step];
    if (!nextPage) {
      const finishRes = await AuthService.authFinish[this.flow](player);
      if (!finishRes) {
        const session = AuthService.authSessions.get(player.id);
        if (session) {
          session.nextPage(player);
        }
      }
      AuthService.authSessions.delete(player.id);

      AuthService.setPage(player, authPages.login);
      return;
    }
    this.errors = [];

    cefDispatchServer(player.player, "Auth/errors", this.errors);

    this.step++;

    AuthService.setPage(player, nextPage);
  }

  static setPage(player: IPlayer, page: string) {
    //@ts-ignore
    console.log("new page: ", page);
    cefDispatchServer(player.player, "Auth/currentForm", page);
    // player.player.call("cefDispatchRpc", ["Rpc/cefCurrentForm", 60000, page]);
    // cefDispatchRpc(player.player, "", "Rpc/cefCurrentForm", 60000, page);
  }

  static async authEmailConfirm(player: IPlayer, activationCode: string) {
    const session = AuthService.authSessions.get(player.id);
    if (!session || session?.lock) return;
    session.lock = true;

    session.errors = [];

    cefDispatchServer(player.player, "Auth/errors", session.errors);
    if (+session.code === +activationCode) {
      session.nextPage(player);
    } else {
      session.errors.push({
        type: "activationCode",
        text: "Неверный код подтверждения",
      });

      cefDispatchServer(player.player, "Auth/errors", session.errors);

      session.lock = false;
      return;
    }
    session.lock = false;
  }

  static async sendActivationCode(player: IPlayer, lock = true) {
    try {
      const session =
        AuthService.authSessions.get(player.id) ??
        new AuthService(player, "authPwdRestFlow");
      const code = MailerService.generateRandomCode();
      // const sendEmailResult = MailerService.sendMail(
      //   session.email,
      //   "register",
      //   code
      // );
      // if (!sendEmailResult) {
      //   session.lock = false;
      //   return false;
      // }
      console.log(code);

      session.code = code;
      if (lock === true) {
        debounceFor(() => {
          session.lock = false;
        }, 10000);
      }
      return true;
    } catch (error) {
      console.error(`❌ | <file> | <name> | error: ${error}`);
      return false;
    }
  }

  static async checkAccount(
    player: IPlayer,
    email: string,
    errorCallback: () => void
  ) {
    const session = AuthService.authSessions.get(player.id);

    if (!session) return false;
    const potentialAccount = await tcpClient.request(
      AuthTopics.getAccountByEmail,
      { email }
    );
    console.log("potencial acc: ", potentialAccount);
    if (potentialAccount) {
      session.errors.push({
        type: "email",
        text: "Аккаунт с такой почтой уже существует",
      });

      cefDispatchServer(player.player, "Auth/errors", session.errors);

      errorCallback();
      return false;
    }

    return true;
  }

  static async promoCodesFormConfirm(player: IPlayer, promoCode: string) {
    const session = AuthService.authSessions.get(player.id);
    if (!session || session.lock) return;
    session.lock = true;

    if (promoCode === "") {
      session.nextPage(player);
      return;
    }
    const checkFoundPromocode = await tcpClient.request(
      PromocodeTopics.checkAvailablePromocode,
      {
        promocode: promoCode,
      }
    );
    console.log("checkFoundPromocode: ", checkFoundPromocode);
    if (!checkFoundPromocode) {
      // player.showNotify([
      //   {
      //     id: `promo ${uuid()}`,
      //     description: "Промокод не найден",
      //     infoType: "error",
      //     timeout: 4000,
      //     title: "Активация промокода",
      //   },
      // ]);
    } else {
      // player.showNotify([
      //   {
      //     id: `promo ${uuid()}`,
      //     description: "Промокод найден, и активируется при создании аккаунта",
      //     infoType: "success",
      //     timeout: 4000,
      //     title: "Активация промокода",
      //   },
      // ]);

      session.promoCode = promoCode;

      session.nextPage(player);
    }
    session.lock = false;
  }
}
