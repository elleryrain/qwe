import "reflect-metadata";
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity("accounts")
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "social_id", type: "varchar" })
  social_id: string;

  @Index("Email")
  @Column({ type: "varchar", length: 255, unique: true })
  email: string;

  @Column({ type: "varchar" })
  password: string;

  @Column({ type: "varchar" })
  hwid: string;

  @CreateDateColumn({ name: "created_at", default: () => "now()" })
  created_at: Date;
}
