import { getLastStaticId } from '../db/actions/actionsPerson';
import { Person } from '../db/entities';

export class GeneratorStaticId {
  static async getNewStaticId() {
    const res = await dbConnection(Person).query(`SELECT nextval('person_static_id_seq') as id`);
    return res[0].id.toString();
  }
}
