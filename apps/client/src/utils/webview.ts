export let mainWebview: BrowserMp | null = null;
if (!mainWebview) {
  mainWebview = mp.browsers.new("http://package/cef/index.html");
}
mp.events.add("dispatchClient", (eventName: string, ...args: any[]) => {
  const processedArgs = args.map((arg) => {
    if (typeof arg === "string") {
      try {
        const parsed = JSON.parse(arg);
        if (typeof parsed === "object" && parsed !== null) return parsed;
      } catch (_) {}
    }
    return arg;
  });
  mp.console.logInfo(
    `event вызван: ${eventName}, ${processedArgs.map((a) => JSON.stringify(a)).join(", ")}`
  );
  mp.events.call(eventName, ...processedArgs);
});

mp.events.add("dispatchRpcClient", async (eventName, rpcTimeout, payload) => {
  return await new Promise<any>((resolve, reject) => {
    if (rpcTimeout) {
      setTimeout(() => {
        resolve(null);
      }, rpcTimeout);
    }
    mainWebview.call(eventName, payload);
  });
});

mp.events.add("cefDispatch", (eventName, payload) => {
  try {
    // mp.console.logInfo("cefDispatchServer: event " + eventName);
    // mp.console.logInfo("cefDispatchServer: payload " + payload);
    // mp.console.logInfo("cefDispatchServer: payload typeof" + typeof payload);
    // mp.console.logInfo("cefDispatchServer: payload typeof: ", typeof data);
    if (mainWebview) {
      mainWebview.call(eventName, payload);
      return;
    }
    mp.console.logInfo("cefDispatchServer: browser not implemented");
  } catch (err) {
    mp.console.logError("cefDispatchServer: error " + err);
  }
});

mp.events.add("dispatchServer", (eventName, ...args) => {
  mp.console.logInfo(eventName);
  mp.console.logInfo(args.join(", "));
  mp.events.callRemote(eventName, ...args);
});

mp.events.add("destroyBrowser", () => {
  mp.console.logInfo("browser was destroyed");
  if (mainWebview) mainWebview.destroy();
  mainWebview = null;
});

// mpClient.onRpc("cefDispatchRpc", async (eventName, rpcTimeout, payload) => {
//   mpClient.console.logInfo("cefDispatchRpc: eventName" + eventName);
//   mpClient.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
//   mpClient.console.logInfo("cefDispatchRpc: payload" + payload);
//   return await new Promise<any>((resolve, reject) => {
//     if (rpcTimeout) {
//       setTimeout(() => {
//         resolve(null);
//       }, rpcTimeout);
//     }
//     mpClient.console.logInfo("cefDispatchRpc: eventName" + eventName);
//     mpClient.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
//     mpClient.console.logInfo("cefDispatchRpc: payload" + payload);
//     mainWebview.call(eventName, payload);
//   });
// });
