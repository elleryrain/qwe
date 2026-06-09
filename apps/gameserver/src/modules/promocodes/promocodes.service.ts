import DB from '../db';
import { addCashDB, addDonateDB, getWalletDB } from '../db/actions/actionsCurrency';
import { checkPromoCode, getPromoCode, savePromoCode } from '../db/actions/actionsPromocodes';
import { Currencies, Person } from '../db/entities';
import { PromocodeError, PromocodeNotFoundError, PromocodeUsedError, PromocodeUserUsedError } from './promocodes.error';
import { PROMO_CODES_FUNCS } from './promocodes.config';
import { uuid } from 'uuidv4';

export class PromoCodesServices {
  static executePromocode = async (player: IPlayer, promocode: string) => {
    try {
      const res = await this.activatePromoCode(player, promocode);
      console.log(`${player.staticId} активировал промокод ${promocode}`);

      player.showNotify([
        {
          id: `promo ${uuid()}`,
          description: `Промокод ${promocode} успешно применён`,
          infoType: 'success',
          title: 'Успешное применение',
          timeout: 4000,
        },
      ]);
    } catch (error) {
      if (error instanceof PromocodeError) {
        player.showNotify([
          {
            id: `error promo ${uuid()}`,
            description: error.message,
            infoType: 'error',
            title: 'Ошибка',
            timeout: 4000,
          },
        ]);
      } else if (error instanceof PromocodeUsedError) {
        player.showNotify([
          {
            id: `error promo ${uuid()}`,
            description: error.message,
            infoType: 'error',
            title: 'Ошибка',
            timeout: 4000,
          },
        ]);
      } else if (error instanceof PromocodeUserUsedError) {
        player.showNotify([
          {
            id: `error promo ${uuid()}`,
            description: error.message,
            infoType: 'error',
            title: 'Ошибка',
            timeout: 4000,
          },
        ]);
      } else {
        player.showNotify([
          {
            id: `error promo ${uuid()}`,
            description: 'Неизвестная ошибка',
            infoType: 'error',
            title: 'Ошибка',
            timeout: 4000,
          },
        ]);
      }
    }
  };
  static activatePromoCode = async (player: IPlayer, code: string) => {
    const promoCodeEntity = await getPromoCode(code);

    if (!promoCodeEntity) throw new PromocodeNotFoundError();
    const usedPromo = await checkPromoCode(player, promoCodeEntity);
    if (usedPromo) throw new PromocodeUserUsedError();

    const queryRunner = DB.dataSource.createQueryRunner();
    await queryRunner.connect();

    await queryRunner.startTransaction();

    try {
      const personRepo = await queryRunner.manager.getRepository(Person);
      const person = await personRepo.findOneBy({
        account_id: player.personId,
      });
      const walletRepo = await queryRunner.manager.getRepository(Currencies);
      const wallet = await walletRepo.findOne({
        where: {
          person_id: player.personId,
        },
      });

      if (promoCodeEntity.reward.cash) {
        await walletRepo.update(wallet.id, {
          cash: wallet.cash + promoCodeEntity.reward.cash,
        });
        const updatedWallet = await walletRepo.findOne({
          where: {
            id: wallet.id,
          },
        });
        cefDispatchServer(player, 'Global/money', updatedWallet.cash);
      }
      if (promoCodeEntity.reward.donate) {
        await personRepo.update(player.personId, {
          donate: person.donate + promoCodeEntity.reward.donate,
        });
      }
      await savePromoCode(player, promoCodeEntity);

      await queryRunner.commitTransaction();

      return true;
    } catch (error) {
      console.error(error);

      await queryRunner.rollbackTransaction();
      return null;
    } finally {
      await queryRunner.release();
    }
  };
}
