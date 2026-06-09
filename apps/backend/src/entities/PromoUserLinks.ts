import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Person } from "./Person";
import { Promocodes } from "./Promocodes";

@Entity({ name: "promo_user_links" })
export class PromocodeUserLinks {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Person, (p) => p.id)
  @JoinColumn({ name: "person_id", referencedColumnName: "id" })
  personId: number;

  @ManyToOne(() => Promocodes, (pr) => pr.id)
  @JoinColumn({ name: "promocode_id", referencedColumnName: "id" })
  promocodeId: number;
}
