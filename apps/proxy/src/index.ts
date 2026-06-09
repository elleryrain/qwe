import net from "net";
import { connect, NatsConnection, JSONCodec } from "nats";

const jc = JSONCodec();

interface RequestMessage {
  id: string;
  subject: string;
  data: any;
  timeout?: number;
}

interface ResponseMessage {
  id: string;
  success: boolean;
  data?: any;
  error?: string;
}

class TcpProxyGateway {
  private natsConnection: NatsConnection | null = null;
  private server: net.Server | null = null;
  private pendingRequests: Map<string, (response: ResponseMessage) => void> =
    new Map();

  async start() {
    await this.connectToNats();

    this.startTcpServer();
  }

  private async connectToNats() {
    try {
      this.natsConnection = await connect({
        servers: process.env.NATS_URL || "localhost:4222",
        name: "tcp-proxy-gateway",
      });

      console.log("✅ Connected to NATS");
      console.log(`📡 NATS server: ${this.natsConnection.getServer()}`);

      this.natsConnection.closed().then((err) => {
        if (err) {
          console.error(`❌ NATS connection closed: ${err.message}`);
        }
      });
    } catch (error: any) {
      console.error("❌ Failed to connect to NATS:", error.message);
      process.exit(1);
    }
  }

  private startTcpServer() {
    this.server = net.createServer((socket) => {
      console.log(
        `✅ Client connected: ${socket.remoteAddress}:${socket.remotePort}`
      );

      let buffer = "";

      socket.on("data", async (data) => {
        buffer += data.toString();

        let newlineIndex;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          const message = buffer.substring(0, newlineIndex);
          buffer = buffer.substring(newlineIndex + 1);

          try {
            const request: RequestMessage = JSON.parse(message);
            console.log(`📥 Received request:`, request);

            const response = await this.handleRequest(request);

            socket.write(JSON.stringify(response) + "\n");
          } catch (error: any) {
            console.error("❌ Error processing message:", error.message);

            const errorResponse: ResponseMessage = {
              id: "unknown",
              success: false,
              error: error.message,
            };

            socket.write(JSON.stringify(errorResponse) + "\n");
          }
        }
      });

      socket.on("error", (error) => {
        console.error(`❌ Socket error:`, error.message);
      });

      socket.on("close", () => {
        console.log(
          `🔌 Client disconnected: ${socket.remoteAddress}:${socket.remotePort}`
        );
      });
    });

    const PORT = parseInt(process.env.TCP_PORT || "5000");
    const HOST = process.env.TCP_HOST || "0.0.0.0";

    this.server.listen(PORT, HOST, () => {
      console.log(`🚀 TCP Proxy Gateway listening on ${HOST}:${PORT}`);
    });
  }

  private async handleRequest(
    request: RequestMessage
  ): Promise<ResponseMessage> {
    if (!this.natsConnection) {
      return {
        id: request.id,
        success: false,
        error: "NATS not connected",
      };
    }

    try {
      const msg = await this.natsConnection.request(
        request.subject,
        jc.encode(request.data),
        { timeout: request.timeout || 5000 }
      );

      const natsResponse = jc.decode(msg.data);

      return {
        id: request.id,
        success: true,
        data: natsResponse,
      };
    } catch (error: any) {
      console.error(
        `❌ NATS request error [${request.subject}]:`,
        error.message
      );

      return {
        id: request.id,
        success: false,
        error: error.message,
      };
    }
  }

  async stop() {
    console.log("Shutting down TCP Proxy Gateway...");

    if (this.server) {
      this.server.close();
    }

    if (this.natsConnection) {
      await this.natsConnection.drain();
    }

    console.log("✅ Shutdown complete");
  }
}

const gateway = new TcpProxyGateway();
gateway.start().catch(console.error);

process.on("SIGINT", async () => {
  await gateway.stop();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await gateway.stop();
  process.exit(0);
});
