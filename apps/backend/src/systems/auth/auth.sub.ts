import { AuthTopics } from "@messages/topics";
import { NatsClient } from "src/connections/nats-сonnection";
import { Person } from "src/entities";
import { AccountRepository } from "src/repositories/account.repository";
import { PersonRepository } from "src/repositories/person.repository";

export class AuthSub {
  constructor(natsClient: NatsClient) {
    natsClient.subscribe(AuthTopics.register, () => {});

    natsClient.subscribe<{ email: string }>(
      AuthTopics.getPersonByEmail,
      async ({ email }) => {
        const person = await PersonRepository.getByEmail(email);
        return person;
      }
    );

    natsClient.subscribe<{ email: string }>(
      AuthTopics.getAccountByEmail,
      async ({ email }) => {
        const account = await AccountRepository.getAccountByEmail(email);
        return account;
      }
    );

    natsClient.subscribe<{ staticId: string; age: number; username: string }>(
      AuthTopics.savePersonData,
      async ({ staticId, age, username }) => {
        return await PersonRepository.saveData(staticId, {
          age,
          username,
        });
      }
    );
    natsClient.subscribe<{ accountId: number }>(
      AuthTopics.getPersonByAccountId,
      async ({ accountId }) => {
        return await PersonRepository.getByAccountId(accountId);
      }
    );

    natsClient.subscribe<{
      data: {
        email: string;
        password: string;
        confirmPassword: string;
        socialId: string;
        hwid?: string;
      };
    }>(AuthTopics.createAccount, async ({ data }) => {
      return await AccountRepository.createAccount(data);
    });
  }
  static setup(natsClient: NatsClient) {
    new AuthSub(natsClient);
  }
}
