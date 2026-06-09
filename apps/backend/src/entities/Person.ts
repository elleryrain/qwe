import "reflect-metadata";
import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Account } from "./Account";

@Entity("person")
@Check("health >= 100")
@Check("health <= 200")
@Check("hunger >= 0")
@Check("hunger <= 100")
@Check("donate >= 0")
export class Person {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Account, (account) => account.id)
  @JoinColumn({ name: "account_id", referencedColumnName: "id" })
  account_id: number;

  @Column({ type: "varchar", length: 255, unique: false, nullable: false })
  username: string;

  @Column({ type: "varchar", length: 2, unique: false, nullable: false })
  age: string;

  @Column({ type: "integer", default: 200 })
  health: number;

  @Column({ type: "integer", default: 100 })
  hunger: number;

  @Column({ type: "varchar", nullable: true })
  city: string;

  @Column({ type: "jsonb", nullable: true })
  last_position: { x: number; y: number; z: number };

  @Column({ type: "integer", default: 0 })
  last_dim: number;

  @Index("staticId")
  @Column({ type: "varchar", unique: true, name: "static_id", nullable: true })
  static_id: string;

  @CreateDateColumn({ name: "created_at", default: () => "now()" })
  created_at: Date;

  @Column({ type: "integer", default: 0, nullable: true })
  donate: number;

  @Column({ type: "boolean", default: false })
  phone: boolean;

  @Column({ type: "varchar", nullable: true })
  photoPath: string;
}
