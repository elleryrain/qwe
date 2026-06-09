import { NatsConnection, JSONCodec, connect, Subscription, Msg } from "nats";

export class NatsClient {
  nc: NatsConnection | null = null;
  jc = JSONCodec();

  async connect(servers: string) {
    if (this.nc) return this.nc;

    this.nc = await connect({ servers, name: "backend services" });

    this.nc.closed().then((err) => {
      if (err) {
        console.error("NATS connection closed with error:", err.message);
      } else {
        console.log("NATS connection closed");
      }
    });

    console.log("Connected to NATS: ", this.nc.getServer());
    return this.nc;
  }

  async request(subject: string, data: any, timeout = 5000) {
    if (!this.nc) throw new Error("NATS not connected");
    const msg = await this.nc.request(subject, this.jc.encode(data), {
      timeout,
    });
    return this.jc.decode(msg.data);
  }

  async publish(subject: string, data: any) {
    if (!this.nc) throw new Error("NATS not connected");
    this.nc.publish(subject, this.jc.encode(data));
  }

  subscribe<T = unknown>(
    subject: string,
    callback: (data: T, msg: Msg) => any | Promise<any>
  ): Subscription {
    if (!this.nc) throw new Error("NATS not connected");
    const sub = this.nc.subscribe(subject);

    (async () => {
      for await (const msg of sub) {
        let data;
        try {
          data = this.jc.decode(msg.data);
        } catch (err) {
          console.error("Failed to decode message data: ", err);
          continue;
        }

        let result;
        try {
          result = callback(data, msg);

          if (result instanceof Promise) {
            result = await result;
          }

          if (typeof result !== "undefined") {
            msg.respond(this.jc.encode(result));
          }
        } catch (err) {
          console.error("ERROR| ", err);
          msg.respond(
            this.jc.encode({ success: false, error: err?.message || "Unknown" })
          );
        }
      }
    })();

    return sub;
  }

  async disconnect() {
    if (this.nc) {
      await this.nc.drain();
      this.nc = null;
    }
    console.log("NATS disconnected");
  }
}
