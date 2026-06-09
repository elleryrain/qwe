import { TPromoCodeData, TRegConfirmData, TRegData } from "@eventsType/Auth";
import { CharacterService } from "../player/character/character.service";
import { AuthService } from "./auth.service";

export class AuthController {
  constructor() {
    cefEventsOn(
      "Auth/registration",
      async (player: IPlayer, payload: TRegData) => {
        AuthService.authRegistration(player, payload);
      }
    );

    cefEventsOn(
      "Auth/registrationConfirm",
      async (player: IPlayer, payload: TRegConfirmData) => {
        AuthService.authEmailConfirm(player, payload.activationCode);
      }
    );

    cefEventsOn(
      "Auth/pormocodeActivation",
      async (player: IPlayer, payload: TPromoCodeData) => {
        AuthService.promoCodesFormConfirm(player, payload.promoCode);
      }
    );
  }
}

(() => {
  new AuthController();
})();
