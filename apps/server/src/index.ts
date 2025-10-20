import "./modules/events";

import { serverRPC } from "./modules/rpc";

mp.events.add("playerJoin", (player) => {
  player.outputChatBox("Добро пожаловать, Вы подключились к серверу");
  console.log("Игрок зашёл");
  player.call("joinedBlya");
});
// server/rpc.example.ts

serverRPC.register("getPlayerStats", async (_args, info) => {
  const player = info.player;
  return {
    id: player?.id,
    name: player?.name,
    ping: player?.ping,
  }; // JSON-совместимый результат [web:6][web:5]
});

// 2) Команда для демонстрации: сервер запрашивает позицию у клиента и шлет уведомление
mp.events.addCommand("rpcdemo", async (player: PlayerMp) => {
  try {
    // const pos = await serverRPC.callClient<{ x: number; y: number; z: number }>(
    //   player,
    //   "getCurrentPosition"
    // );
    const pos = await serverRPC.callClient(player, "getCurrentPosition", []);
    console.log(pos);
    cefDispatchServer(player, "Router/newLocation", "auth");
    player.call("cefDispatchRpc", ["Rpc/cefCurrentForm", 60000, "promo-code"]);
    //@ts-ignore
    // cefDispatchRpc(player, "", "Rpc/cefCurrentForm", 60000, "promo-code");
    // console.log("pos: ", pos);
    // await serverRPC.callClient<void>(player, "showNotification", {
    //   text: `Ваши координаты: ${pos?.x.toFixed(2)}, ${pos?.y.toFixed(2)}, ${pos?.z.toFixed(2)}`,
    // }); // последовательные client RPC вызовы [web:6][web:5]
  } catch (e: any) {
    console.log(e);
    player.outputChatBox(`RPC error: ${e.message}`); // обработка ошибок/таймаутов [web:6][web:5]
  }
});

// 3) Fire-and-forget вызов без ответа
mp.events.addCommand("rpcnotify", (player: PlayerMp) => {
  void serverRPC.callClient(
    player,
    "showNotification",
    [{ text: "Сообщение без ожидания ответа" }],
    { noRet: true }
  ); // noRet как «триггер» [web:6][web:5]
});
