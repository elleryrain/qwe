//@ts-nocheck
import type { onCefDispatch } from "@cefDispatcher";
import { mainWebview } from "@client/utils/webview";

type Filter<T> = {
  [K in keyof T as T[K] extends never | null | undefined ? never : K]: T[K];
};

type CEFDispatchWithSelector = Filter<onCefDispatch>;

export type CreatedOCD = keyof onCefDispatch;

declare global {
  function cefDispatchClient(type: string): void;
  function cefDispatchClient<K extends CreatedOCD>(
    type: K,
    ...[payload]: K extends keyof CEFDispatchWithSelector
      ? CEFDispatchWithSelector[K]["args"]["payload"]
      : K extends Omit<keyof CreatedOCD, keyof CEFDispatchWithSelector>
        ? [] | [undefined]
        : never
  ): void;
}

/**
 * Отправить данные на CEF
 * @param eventName имя ивента для отправки данных
 */

function cefDispatch<K extends CreatedOCD>(
  eventName: K,
  ...[payload]: K extends keyof CEFDispatchWithSelector
    ? CEFDispatchWithSelector[K]["args"]["payload"]
    : K extends Omit<keyof CreatedOCD, keyof CEFDispatchWithSelector>
      ? [] | [undefined]
      : never
) {
  if (mainWebview) mainWebview.call(eventName, payload);
}

global.cefDispatchClient = cefDispatch;
