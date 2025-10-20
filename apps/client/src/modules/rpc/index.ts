import { mainWebview } from "@client/utils/webview";
import { RpcEvents } from "@shared/rpc/rpc.events";

interface RPCInfo {
  id: string;
  environment: "client" | "server";
}

export type RPCHandler<T = any, R = any> = (
  args: T,
  info: RPCInfo
) => R | Promise<R>;

interface RPCOptions {
  timeout?: number;
  noRet?: boolean;
}

class RPCServiceClient {
  private procedures: Map<string, RPCHandler> = new Map();
  private pendingRequests: Map<
    string,
    { resolve: Function; reject: Function; timeout: number }
  > = new Map();
  private debugMode: boolean = false;

  private initializeEvents(): void {
    // mp.events.add(RpcEvents.request, this.handleRequest.bind(this));
    // mp.events.add(RpcEvents.response, this.handleResponse.bind(this));
    mp.events.add({
      [RpcEvents.request]: this.handleRequest.bind(this),
      [RpcEvents.response]: this.handleResponse.bind(this),
      cefDispatchRpc: async (eventName, rpcTimeout, payload) => {
        mp.console.logInfo("cefDispatchRpc: eventName" + eventName);
        mp.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
        mp.console.logInfo("cefDispatchRpc: payload" + payload);
        return await new Promise<any>((resolve, reject) => {
          if (rpcTimeout) {
            setTimeout(() => {
              resolve(null);
            }, rpcTimeout);
          }
          mp.console.logInfo("cefDispatchRpc: eventName" + eventName);
          mp.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
          mp.console.logInfo("cefDispatchRpc: payload" + payload);
          mainWebview.call(eventName, payload);
        });
      },
    });
  }

  constructor(debugMode: boolean) {
    this.initializeEvents();
    this.debugMode = debugMode;
  }

  private log(...args: any[]) {
    if (this.debugMode) {
      mp.console.logInfo(args.join(" "));
    }
  }

  private async handleRequest(
    id: string,
    name: string,
    args: any
  ): Promise<void> {
    this.log(`Reseived request: "${name}"`);

    const handler = this.procedures.get(name);
    if (!handler) {
      mp.events.callRemote(RpcEvents.response, id, {
        error: "PROCEDURE_NOT_FOUND",
      });
      return;
    }

    try {
      const info: RPCInfo = {
        id,
        environment: "server",
      };
      const result = await handler(args, info);
      this.log(JSON.stringify(info, null, 2));
      this.log(JSON.stringify(result, null, 2));
      this.log(JSON.stringify({ result: result }));
      mp.events.callRemote(RpcEvents.response, id, result);
    } catch (err) {
      mp.console.logInfo(JSON.stringify(err, null, 2));
      mp.events.callRemote(RpcEvents.response, id, {
        error: (err as Error).message || "INTERNAL_ERROR",
      });
    }
  }

  private handleResponse(...args: any): void {
    const id: string = args[0];
    const data = args[1];
    const pending = this.pendingRequests.get(id);
    if (!pending) return;

    clearTimeout(pending.timeout);
    this.pendingRequests.delete(id);

    if (data.error) {
      pending.reject(new Error(data.error));
    } else {
      pending.resolve(data);
    }
  }

  callServer<T = any>(
    name: string,
    args?: any,
    options: RPCOptions = {}
  ): Promise<T> {
    return new Promise((resolve, reject) => {
      const id = this.generateId();
      const timeout = options.timeout || 10000;
      this.log(`Calling server procedure "${name}"`);

      if (options.noRet) {
        mp.events.callRemote(RpcEvents.request, id, name, args);
        resolve(undefined);
        return;
      }

      const handeTimeout = setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error("REQUEST_TIMEOUT"));
      }, timeout);

      this.pendingRequests.set(id, { resolve, reject, timeout: handeTimeout });
    });
  }

  generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }

  register(name: string, handler: RPCHandler) {
    if (this.procedures.has(name)) {
      throw new Error(`Procedure "${name}" is already registered`);
    }
    this.procedures.set(name, handler);
    this.log(`Registered procedure: "${name}"`);
  }

  unregister(name: string) {
    this.procedures.delete(name);
    this.log(`Unregistered procedure: "${name}"`);
  }
}

export const clientRPC = new RPCServiceClient(true);
