import { Promocodes, PromocodeUserLinks } from "../entities";
import { Repository } from "typeorm";
import { PersonRepository } from "./person.repository";

export class PromocodeRepository {
  /** Проверка, введён ли уже этот промокод у игрока */
  static async isPromocodeLinked(playerStaticId: string, promocodeId: number) {
    const person = await PersonRepository.getByStaticId(playerStaticId);
    if (!person) return null;

    const [link] = await dbConnection(PromocodeUserLinks).query(
      `SELECT * FROM promo_user_links WHERE person_id = ${person.id} AND promocode_id = ${promocodeId} LIMIT 1`
    );
    return link;
  }

  /** Получить промокод по строке */
  static async getByCode(code: string): Promise<Promocodes | null> {
    return await dbConnection(Promocodes).findOne({
      where: { promocode: code },
    });
  }

  /** Проверить доступность промокода */
  static async isAvailable(code: string): Promise<boolean> {
    const exists = await this.getByCode(code);
    return !!exists;
  }

  /** Применить промокод игроку */
  static async linkPromocode(playerStaticId: string, promoCodes: Promocodes) {
    const person = await PersonRepository.getByStaticId(playerStaticId);
    if (!person) return null;

    const promoLink = new PromocodeUserLinks();
    promoLink.personId = person.id;
    promoLink.promocodeId = promoCodes.id;

    return dbConnection(PromocodeUserLinks).insert(promoLink);
  }
}
