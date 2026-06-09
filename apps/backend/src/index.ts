import "reflect-metadata";
import { NatsClient } from "./connections/nats-сonnection";
import { AuthTopics } from "@messages/topics";
import { AppDataSource } from "./connections/database";
import { PromocodeSub } from "./systems/promocode/promocode.sub";
import { AuthSub } from "./systems/auth/auth.sub";
import { Account } from "./entities";

export const natsClient = new NatsClient();

async function startBackendService() {
  await AppDataSource.initialize();

  (global as any).dbConnection =
    AppDataSource.getRepository.bind(AppDataSource);

  console.log("✅ База данных подключенаq");
  await natsClient.connect("nats://localhost:4222");
  console.log("dbConnection: ", dbConnection);
  PromocodeSub.setup(natsClient);
  AuthSub.setup(natsClient);

  natsClient.subscribe<{
    email: string;
  }>(AuthTopics.register, async (data, msg) => {
    console.log("data: ", data);
    // console.log("Raw message data:", msg.data);
    // const data = natsClient.jc.decode(msg.data);
    console.log("Request:", data);

    const response = {
      success: true,
      data: {
        id: 123,
        email: data.email,
        login: "testUser",
      },
    };
    return response;
  });
  console.log(
    "🚀 Backend service для NATS запущен и готов принимать сообщения"
  );
  // const response = await natsClient.request("auth.account.get", {
  //   email: "test@mail.com",
  // });
  // console.log("Response:", response);
}

startBackendService().catch((err) => {
  console.error("❌ Ошибка запуска backend сервиса:", err);
  process.exit(1);
});
