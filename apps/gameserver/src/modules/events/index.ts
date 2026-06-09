import { emitCefDispatch, onCefDispatch, onRpc } from "@cefDispatcher/index";
import { serverRPC } from "../rpc";
import { PlayersService } from "@server/systems/player/players.service";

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
    player: PlayerMp,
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

  function cefEventsOn<K extends CreatedECD>(
    type: K,
    callback: (player: any, payload: CEFDispatchWithPayload[K]) => void
  );
  // function cefEventsOff<K extends CreatedECD>(
  //   type: K,
  //   callback: (
  //     player: IPlayer,
  //     ...[payload]: K extends keyof CEFDispatchWithPayload
  //       ? [CEFDispatchWithPayload[K]]
  //       : K extends Exclude<CreatedOCD, CEFDispatchWithSelector>
  //         ? [] | [undefined]
  //         : never
  //   ) => void
  // );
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
  let protectedPayload: string | undefined;

  if (
    payload !== null &&
    payload !== undefined &&
    typeof payload === "object"
  ) {
    protectedPayload = JSON.stringify(payload);
  } else if (payload !== undefined) {
    protectedPayload = JSON.stringify(payload);
  }

  // console.log(protectedPayload);
  player.call("cefDispatch", [eventName, protectedPayload]);
}

export function cefEventsOn<K extends keyof CEFDispatchWithPayload>(
  eventName: K,
  callback: (
    player: any,
    payload: CEFDispatchWithPayload[K]
  ) => void | Promise<void>
): void {
  mp.events.add(eventName, async (player: PlayerMp, payloadJson: string) => {
    console.log("cefEventsOn: ", eventName);
    const extendedPlayer = PlayersService.players.get(player.id);
    console.log(extendedPlayer);
    const payload = JSON.parse(payloadJson)[0] as CEFDispatchWithPayload[K];
    await callback(extendedPlayer, payload);
  });
}

export function cefEventsOff<K extends CreatedECD>(
  eventName: K,
  callback: Function
): void {
  mp.events.remove(eventName);
}

global.cefDispatchRpc = cefDispatchRpc;
global.cefDispatchServer = cefDispatch;
global.cefEventsOn = cefEventsOn;
