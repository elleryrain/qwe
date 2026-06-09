import net from "net";
import { EventEmitter } from "events";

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

export class TcpClient extends EventEmitter {
  private client: net.Socket | null = null;
  private buffer = "";
  private pendingRequests: Map<
    string,
    {
      resolve: (data: any) => void;
      reject: (error: Error) => void;
      timeout: NodeJS.Timeout;
    }
  > = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;
  private reconnectDelay = 1000;
  private isConnecting = false;

  constructor(
    private host: string = "localhost",
    private port: number = 5000
  ) {
    super();
  }

  async connect(): Promise<boolean> {
    if (this.client || this.isConnecting) {
      return true;
    }

    this.isConnecting = true;

    return new Promise((resolve, reject) => {
      this.client = net.createConnection(
        { host: this.host, port: this.port },
        () => {
          console.log(
            `✅ Connected to TCP Proxy Gateway at ${this.host}:${this.port}`
          );
          this.reconnectAttempts = 0;
          this.isConnecting = false;
          this.emit("connected");
          resolve(true);
        }
      );

      this.client.on("data", (data) => {
        this.handleData(data);
      });

      this.client.on("error", (error) => {
        console.error("❌ TCP Client error:", error.message);
        this.isConnecting = false;
        this.emit("error", error);
        reject(error);
      });

      this.client.on("close", () => {
        console.log("🔌 Disconnected from TCP Proxy Gateway");
        this.client = null;
        this.isConnecting = false;
        this.emit("disconnected");

        this.reconnect();
      });
    });
  }

  private handleData(data: Buffer) {
    this.buffer += data.toString();

    let newlineIndex;
    while ((newlineIndex = this.buffer.indexOf("\n")) !== -1) {
      const message = this.buffer.substring(0, newlineIndex);
      this.buffer = this.buffer.substring(newlineIndex + 1);

      try {
        const response: ResponseMessage = JSON.parse(message);
        this.handleResponse(response);
      } catch (error: any) {
        console.error("❌ Error parsing response:", error.message);
      }
    }
  }

  private handleResponse(response: ResponseMessage) {
    const pending = this.pendingRequests.get(response.id);

    if (pending) {
      clearTimeout(pending.timeout);
      this.pendingRequests.delete(response.id);

      if (response.success) {
        pending.resolve(response.data);
      } else {
        pending.reject(new Error(response.error || "Unknown error"));
      }
    }
  }

  async request<T = any>(
    subject: string,
    data: any,
    timeout = 5000
  ): Promise<T> {
    if (!this.client) {
      throw new Error("Not connected to TCP Proxy Gateway");
    }

    const id = this.generateRequestId();

    const request: RequestMessage = {
      id,
      subject,
      data,
      timeout,
    };

    return new Promise((resolve, reject) => {
      const timeoutHandle = setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error(`Request timeout: ${subject}`));
      }, timeout);

      this.pendingRequests.set(id, {
        resolve,
        reject,
        timeout: timeoutHandle,
      });

      this.client!.write(JSON.stringify(request) + "\n");
    });
  }

  private generateRequestId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private reconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error("❌ Max reconnect attempts reached");
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * this.reconnectAttempts;

    console.log(
      `⏳ Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`
    );

    setTimeout(() => {
      this.connect().catch((error) => {
        console.error("❌ Reconnection failed:", error.message);
      });
    }, delay);
  }

  disconnect() {
    if (this.client) {
      this.client.end();
      this.client = null;
    }

    this.pendingRequests.forEach((pending) => {
      clearTimeout(pending.timeout);
      pending.reject(new Error("Connection closed"));
    });

    this.pendingRequests.clear();
  }
}

export const tcpClient = new TcpClient(
  process.env.TCP_PROXY_HOST || "localhost",
  parseInt(process.env.TCP_PROXY_PORT || "5000")
);
