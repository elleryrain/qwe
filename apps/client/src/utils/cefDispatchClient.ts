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

function cefDispatch(eventName: string, ...args: any[]): void {
  mp.console.logInfo("Роутинг начался");
  mp.console.logInfo(JSON.stringify(mainWebview));

  const processedArgs = args.map((arg) =>
    typeof arg === "object" && arg !== null ? JSON.stringify(arg) : arg
  );

  if (mainWebview) {
    mainWebview.call(eventName, ...processedArgs);
  } else {
    mp.console.logInfo("mainWebview не инициализирован");
  }
}

global.cefDispatchClient = cefDispatch;
