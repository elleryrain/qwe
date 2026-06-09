import { Person } from "../../entities";

export class GeneratorStaticId {
  static async getNewStaticId() {
    const res = await dbConnection(Person).query(
      `SELECT nextval('person_static_id_seq') as id`
    );
    return res[0].id.toString();
  }
}
