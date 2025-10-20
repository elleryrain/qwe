import { clientRPC } from "../rpc";

const built = Object.assign(Object.create(Object.getPrototypeOf(mp)), mp, {
  onRpc(name: string, func: any) {
    clientRPC.register(name, func);
  },
  emitRpc(
    name: string,
    args?: any,
    options?: { timeout?: number; noRet?: boolean }
  ) {
    return clientRPC.callServer(name, args, options);
  },
});

if (!(globalThis as any).mpClient) {
  Object.defineProperty(globalThis, "mpClient", {
    value: built,
    writable: false,
    configurable: false,
  });
}
