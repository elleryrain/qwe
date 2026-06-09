import { AppDataSource } from "src/connections/database";
import { Account, Person } from "../entities";
import { HashGenerator } from "src/utils/hash";
import { GeneratorStaticId } from "src/modules/staticIdGenerator";

export class AccountRepository {
  static async createAccount(data: {
    email: string;
    password: string;
    confirmPassword: string;
    socialId: string;
    hwid?: string;
  }) {
    return await AppDataSource.transaction(async (em) => {
      try {
        if (data.password !== data.confirmPassword) {
          throw new Error("Пароли не совпадают");
        }

        const potentialAccount = await AccountRepository.getAccountByEmail(
          data.email
        );
        if (potentialAccount) {
          throw new Error("Аккаунт с таким email уже существует");
        }

        const accountRepo = em.getRepository(Account);
        const personRepo = em.getRepository(Person);

        const account = accountRepo.create({
          email: data.email,
          password: HashGenerator.hashPassword(data.password),
          social_id: data.socialId,
          hwid: data.hwid || "",
        });

        const newAccountResult = await em.insert(Account, account);
        if (newAccountResult.identifiers.length === 0)
          throw new Error("failed to create account");
        account.id = newAccountResult.identifiers[0].id;

        const person = personRepo.create({
          account_id: account.id,
          static_id: await GeneratorStaticId.getNewStaticId(),
          donate: 0,
          username: "",
          age: "",
        });
        const newPersonResult = await em.insert(Person, person);
        if (newPersonResult.identifiers.length === 0)
          throw new Error("failed to create person");
        person.id = newPersonResult.identifiers[0].id;

        return account;
      } catch (error) {
        console.error(`❌ | AccountRepository.createAccount | error: ${error}`);
        throw new Error("Failed to create account");
      }
    });
  }

  static async deleteAccount(id: number) {
    if (isNaN(id)) return;
    await dbConnection(Account)
      .createQueryBuilder()
      .delete()
      .where("id = :i", { i: id })
      .execute();
  }

  static async getAccountByEmail(email: string) {
    try {
      return await dbConnection(Account).findOneBy({
        email: email,
      });
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  static async getAccountBySocialId(socialId: string) {
    try {
      return await dbConnection(Account).findOneBy({
        social_id: socialId,
      });
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  static async getAccountByHWId(hwid: string) {
    try {
      return await dbConnection(Account).findOneBy({
        hwid: hwid,
      });
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  static async getAccount(email: string, socialId: string, hwid: string) {
    try {
      const account = await dbConnection(Account)
        .createQueryBuilder("acc")
        .where(
          "acc.email = :email or acc.social_id = :socialId or acc.hwid = :hwid",
          {
            email,
            socialId,
            hwid,
          }
        )
        .getOne();
      return account;
    } catch (error) {
      console.error(`❌ | AccountRepository.getAccount | error: ${error}`);
      return null;
    }
  }

  static async getAccountByStaticId(staticId: string) {
    return await dbConnection(Account)
      .createQueryBuilder("ac")
      .innerJoin("person", "p", "p.account_id = ac.id")
      .where("p.static_id = :i", { i: staticId })
      .getOne();
  }

  static async saveAccountData(data: Account) {
    try {
      const resultUpdate = await dbConnection(Account).update(data.id, {
        email: data.email,
        password: data.password,
      });
      return resultUpdate.affected > 0;
    } catch (error) {
      console.error(`❌ | AccountRepository.saveAccountData | error: ${error}`);
      return false;
    }
  }
}
