import { PromocodeTopics } from "@messages/topics";
import { NatsClient } from "src/connections/nats-сonnection";
import { PromocodeRepository } from "src/repositories/promocode.repository";

export class PromocodeSub {
  constructor(natsClient: NatsClient) {
    natsClient.subscribe<{ promocode: string }>(
      PromocodeTopics.checkAvailablePromocode,
      async (data) => {
        const { promocode } = data;
        const res = await PromocodeRepository.isAvailable(promocode);
        return res;
      }
    );
  }

  static setup(natsClient: NatsClient) {
    new PromocodeSub(natsClient);
  }
}
