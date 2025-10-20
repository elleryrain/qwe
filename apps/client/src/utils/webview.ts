export let mainWebview: BrowserMp | null = null;
if (!mainWebview) {
  mainWebview = mp.browsers.new("package://cef/index.html");
}
mp.events.add("dispatchClient", (eventName, ...arg) => {
  console.log("event вызван: ", eventName, ...arg);
  mainWebview.call(eventName, ...arg);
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
  mp.console.logInfo("cefDispatchServer: " + eventName);
  mp.console.logInfo("cefDispatchServer: " + payload);
  mainWebview.call(eventName, payload);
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
