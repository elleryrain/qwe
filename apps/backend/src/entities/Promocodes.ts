import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";
import { TPromocodeDB } from "../../../shared/promocodes/promocodes.types";
import { TPromocodeTypes } from "../../../shared/promocodes/promocodes.enums";

@Entity()
export class Promocodes {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column({ type: "varchar" })
  promocode: string;

  @Column({ type: "jsonb" })
  reward: TPromocodeDB;

  @Column({
    type: "enum",
    enum: TPromocodeTypes,
    default: TPromocodeTypes.default,
  })
  promo_type: TPromocodeTypes;
}
