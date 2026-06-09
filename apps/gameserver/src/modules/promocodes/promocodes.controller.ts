import { PromocodesEvents } from '@shared/promocodes/promocodes.events';
import { PromoCodesServices } from './promocodes.service';

export class PromocodesController {
  constructor() {
    altServer.onRpc(PromocodesEvents.activatePromo, async (player: IPlayer, code: string) => {
      return await PromoCodesServices.activatePromoCode(player, code);
    });
  }
}
