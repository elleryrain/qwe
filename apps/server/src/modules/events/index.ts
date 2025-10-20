import { emitCefDispatch, onCefDispatch, onRpc } from "@cefDispatcher/index";
import { serverRPC } from "../rpc";

type Filter<T> = {
  [K in keyof T as T[K] extends never | null | undefined ? never : K]: T[K];
};

type CEFDispatchWithPayload = Filter<emitCefDispatch>;
type CEFDispatchWithSelector = Filter<onCefDispatch>;

export type CreatedECD = keyof emitCefDispatch;
export type CreatedOCD = keyof onCefDispatch;

type CEFRpcWithSelector = Filter<onRpc>;
type CretedRPC = keyof onRpc;

declare global {
  function cefDispatchServer<K extends CreatedOCD>(
    player: Player,
    type: K,
    ...[payload]: K extends keyof CEFDispatchWithSelector
      ? CEFDispatchWithSelector[K]["args"]["payload"]
      : K extends Exclude<CreatedOCD, CEFDispatchWithSelector>
        ? [] | [undefined]
        : never
  ): void;

  function cefDispatchRpc<K extends CretedRPC>(
    player: PlayerMp,
    eventName: K,
    emitName: string,
    rpcTimeout: number = 60000,
    ...[payload]: K extends keyof CEFRpcWithSelector
      ? CEFRpcWithSelector[K]["args"]
      : K extends Omit<keyof CreatedECD, keyof CEFRpcWithSelector>
        ? [] | [undefined]
        : never
  ): Promise<CEFRpcWithSelector[K]["returnType"] | null>;
}

async function cefDispatchRpc<K extends CretedRPC>(
  player: PlayerMp,
  eventName: K,
  emitName: string,
  rpcTimeout = 60000,
  ...[payload]: K extends keyof CEFRpcWithSelector
    ? CEFRpcWithSelector[K]["args"]["payload"]
    : K extends Exclude<CreatedOCD, CEFDispatchWithSelector>
      ? [] | [undefined]
      : never
): Promise<CEFRpcWithSelector[K]["returnType"] | null> {
  if (rpcTimeout) {
    setTimeout(() => {
      return null;
    }, rpcTimeout);
  }
  console.log(eventName, emitName, rpcTimeout, payload);
  await serverRPC.callCef(player, eventName, [emitName, rpcTimeout, payload], {
    noRet: true,
  });
}

/**
 * Отправить данные на CEF
 * @param player игрок которому будут отправлены данные
 * @param eventName имя ивента для отправки данных
 */

function cefDispatch<K extends CreatedOCD>(
  player: PlayerMp,
  eventName: K,
  ...[payload]: K extends keyof CEFDispatchWithSelector
    ? CEFDispatchWithSelector[K]["args"]["payload"]
    : K extends Omit<keyof CreatedOCD, keyof CEFDispatchWithSelector>
      ? [] | [undefined]
      : never
) {
  player.call("cefDispatch", [eventName, payload]);
}

global.cefDispatchRpc = cefDispatchRpc;
global.cefDispatchServer = cefDispatch;
