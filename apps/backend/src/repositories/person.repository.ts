import { Person, Account } from "../entities";

export class PersonRepository {
  static async getLastStaticId(): Promise<string | null> {
    try {
      const last = await dbConnection(Person)
        .createQueryBuilder("person")
        .select()
        .orderBy("created_at", "DESC")
        .limit(1)
        .getOne();
      return last?.static_id ?? "AA1";
    } catch (error) {
      console.error("PersonRepository.getLastStaticId error:", error);
      return null;
    }
  }

  static async getByStaticId(staticId: string): Promise<Person | null> {
    try {
      return await dbConnection(Person).findOneBy({ static_id: staticId });
    } catch (error) {
      console.error("PersonRepository.getByStaticId error:", error);
      return null;
    }
  }

  static async getByAccountId(accountId: number): Promise<Person | null> {
    try {
      return await dbConnection(Person)
        .createQueryBuilder("p")
        .innerJoin("accounts", "ac", "ac.id = p.account_id")
        .where("ac.id = :accountId", { accountId })
        .getOne();
    } catch (error) {
      console.error("PersonRepository.getByAccountId error:", error);
      return null;
    }
  }

  static async getById(id: number): Promise<Person | null> {
    try {
      return await dbConnection(Person).findOne({ where: { id } });
    } catch (error) {
      console.error("PersonRepository.getById error:", error);
      return null;
    }
  }

  static async getByEmail(email: string): Promise<Person | null> {
    try {
      const account = await dbConnection(Account).findOne({ where: { email } });
      if (!account) throw new Error(`Account with email ${email} not found`);
      return PersonRepository.getByAccountId(account.id);
    } catch (err) {
      console.error("PersonRepository.getByEmail error:", err);
      throw err;
    }
  }

  static async updateDonate(personId: number, coins: number): Promise<Person> {
    try {
      const person = await PersonRepository.getById(personId);
      if (!person) throw new Error("Person not found");
      person.donate += coins;
      await dbConnection(Person).save(person);
      return person;
    } catch (err) {
      console.error("PersonRepository.updateDonate error:", err);
      throw err;
    }
  }

  static async saveData(
    staticId: string,
    data: { age: number; username: string }
  ): Promise<void> {
    try {
      const person = await PersonRepository.getByStaticId(staticId);
      if (person) {
        person.age = String(data.age);
        person.username = data.username;
        await dbConnection(Person).update(person.id, person);
      }
    } catch (error) {
      console.error("PersonRepository.saveData error:", error);
    }
  }

  static async savePlayerData(
    personId: number,
    pos: { x: number; y: number; z: number },
    dimension: number,
    hunger: number,
    health: number
  ): Promise<void> {
    try {
      await dbConnection(Person).update(personId, {
        last_position: pos,
        last_dim: dimension,
        hunger: hunger,
        health: health,
      });
    } catch (error) {
      console.error("PersonRepository.savePlayerData error:", error);
    }
  }

  static async getHealth(staticId: string): Promise<number | null> {
    try {
      const person = await PersonRepository.getByStaticId(staticId);
      return person?.health ?? null;
    } catch (error) {
      console.error("PersonRepository.getHealth error:", error);
      return null;
    }
  }

  static async getHunger(staticId: string): Promise<number | null> {
    try {
      const person = await PersonRepository.getByStaticId(staticId);
      return person?.hunger ?? null;
    } catch (error) {
      console.error("PersonRepository.getHunger error:", error);
      return null;
    }
  }

  static async getVital(
    staticId: string
  ): Promise<{ hunger: number; health: number } | null> {
    try {
      const person = await PersonRepository.getByStaticId(staticId);
      if (!person) return null;
      return { hunger: person.hunger, health: person.health };
    } catch (error) {
      console.error("PersonRepository.getVital error:", error);
      return null;
    }
  }

  static async saveVital(
    staticId: string,
    data: { hunger: number; health: number }
  ): Promise<void> {
    try {
      if (
        !data.health ||
        !data.hunger ||
        isNaN(data.hunger) ||
        isNaN(data.health) ||
        typeof data.health !== "number" ||
        typeof data.hunger !== "number"
      )
        return;
      const person = await PersonRepository.getByStaticId(staticId);
      if (!person) return;
      await dbConnection(Person).update(person.id, {
        health: data.health,
        hunger: data.hunger,
      });
    } catch (error) {
      console.error("PersonRepository.saveVital error:", error);
    }
  }

  static async givePhone(staticId: string): Promise<Person | null> {
    try {
      const person = await PersonRepository.getByStaticId(staticId);
      if (!person) return null;
      person.phone = true;
      await dbConnection(Person).save(person);
      return person;
    } catch (error) {
      console.error("PersonRepository.givePhone error:", error);
      return null;
    }
  }

  static async updatePhone(
    staticId: string,
    toggle: boolean
  ): Promise<boolean> {
    try {
      const result = await dbConnection(Person).update(
        { static_id: staticId },
        {
          phone: toggle,
        }
      );
      return result.affected > 0;
    } catch (error) {
      console.error("PersonRepository.updatePhone error:", error);
      return false;
    }
  }

  static async updatePhoto(
    personId: number,
    photoPath: string
  ): Promise<boolean> {
    try {
      await dbConnection(Person).update(personId, { photoPath });
      return true;
    } catch (err) {
      console.error("PersonRepository.updatePhoto error:", err);
      return false;
    }
  }
}
