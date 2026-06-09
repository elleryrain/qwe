import "reflect-metadata";
import { Person, Promocodes, PromocodeUserLinks } from "src/entities";
import { Account } from "src/entities/Account";
import { DataSource, EntitySchema, ObjectType, Repository } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "vrussia_db",
  entities: [Account, PromocodeUserLinks, Promocodes, Person],
  synchronize: true,
  logging: false,
});

type Repo<Entity> = ObjectType<Entity> | EntitySchema<Entity> | string;

declare global {
  function dbConnection<Entity>(target: Repo<Entity>): Repository<Entity>;
}
