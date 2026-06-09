import { RpcEvents } from "@shared/rpc/rpc.events";
type RPCHandler<T = any, R = any> = (args: T, info: RPCInfo) => R | Promise<R>;

interface RPCInfo {
  id: string;
  environment: "client" | "server";
  player?: PlayerMp;
}

interface RPCOptions {
  timeout?: number;
  noRet?: boolean;
}

class RPCServiceServer {
  private procedures = new Map<string, RPCHandler>();
  private pendingRequests = new Map<
    string,
    {
      resolve: (v: any) => void;
      reject: (e: any) => void;
      timeout: NodeJS.Timeout;
    }
  >();

  private debugMode: boolean = false;

  private initializeEvents(): void {
    mp.events.add({
      [RpcEvents.request]: this.handleRequest.bind(this),
      [RpcEvents.response]: this.handleResponse.bind(this),
    });
  }

  constructor(debugMode: boolean) {
    this.initializeEvents();

    this.debugMode = debugMode;
  }

  private log(...args: unknown[]) {
    if (this.debugMode) {
      console.log("[RPC SERVER]: ", args);
    }
  }

  private async handleRequest(
    player: PlayerMp,
    id: string,
    name: string,
    args: unknown[]
  ) {
    this.log(`Received request "${name}"`);
    const handler = this.procedures.get(name);
    if (!handler) {
      player.callProc(RpcEvents.response, [
        id,
        { error: "PROCEDURE_NOT_FOUND" },
      ]);
      return;
    }

    try {
      const info: RPCInfo = {
        id,
        environment: "server",
      };
      const result = await handler([player, ...args], info);
      player.callProc(RpcEvents.response, [id, { result }]);
    } catch (err: unknown) {
      player.callProc(RpcEvents.response, [
        id,
        {
          error: (err as Error).message || "INTERNAL_SERVER_ERROR",
        },
      ]);
    }
  }

  private async handleResponse(player: PlayerMp, ...args: any) {
    console.log(player);
    console.log(args);
    // console.log("handle response", args);
    const id: string = args[0];
    const data: any = args[1];
    // console.log("handle response", id, data);
    const pending = this.pendingRequests.get(id);
    console.log(pending);
    if (!pending) return;

    clearTimeout(pending.timeout);
    this.pendingRequests.delete(id);

    if (data.error) {
      pending.reject(new Error(data.error));
    } else {
      pending.resolve(data);
    }
  }

  /**
   * Метод для регистрации RPC эвента
   * @param name
   * @param handler
   */
  register<T = any, R = any>(name: string, handler: RPCHandler<T, R>): void {
    if (this.procedures.has(name)) {
      throw new Error(`Procedure "${name}" is already registered`);
    }
    this.procedures.set(name, handler);
    this.log(`Register procedure: "${name}"`);
  }

  /**
   * Метод для удаления существующего эвента
   * @param name
   */
  unregister(name: string) {
    this.procedures.delete(name);
    this.log(`Unregistered procedure "${name}"`);
  }

  callClient<T = any>(
    player: PlayerMp,
    name: string,
    args: any[],
    options: RPCOptions = {}
  ): Promise<T> {
    return new Promise((resolve, reject) => {
      const id = this.generateId();
      const timeout = options.timeout || 10000;

      this.log(`Calling client procedure "${name}" for player ${player.id}`);
      if (options.noRet) {
        player.call(RpcEvents.request, [id, name, ...args]);
      }

      const timeoutHandle = setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error("ERROR_TIMEOUT"));
      }, timeout);

      this.pendingRequests.set(id, { resolve, reject, timeout: timeoutHandle });
      console.log("request id: ", id, name);
      player.call(RpcEvents.request, [id, name, ...args]);
    });
  }

  callClients<T = any>(
    players: PlayerMp[],
    name: string,
    args?: any,
    options = {}
  ): Promise<T[]> {
    return Promise.all(
      players.map((player) => this.callClient(player, name, args, options))
    );
  }
  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }

  callCef(
    player: PlayerMp,
    name: string,
    args?: any,
    options: RPCOptions = {}
  ) {
    return new Promise((resolve, reject) => {
      const id = this.generateId();
      const timeout = options.timeout || 10000;

      this.log(`Calling client procedure "${name}" for player ${player.id}`);
      console.log(args);
      if (options.noRet) {
        console.log(name, args);
        player.call("cefDispatchRpc", args);
        return;
      }

      const timeoutHandle = setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error("ERROR_TIMEOUT"));
      }, timeout);

      this.pendingRequests.set(id, { resolve, reject, timeout: timeoutHandle });
      console.log("request id: ", id);
      player.call("cefDispatchRpc", [name, ...args]);
    });
  }
}

export const serverRPC = new RPCServiceServer(true);
