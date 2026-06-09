import "./modules/events";
import "./systems/auth/auth.controller";
import { serverRPC } from "./modules/rpc";
import { PlayersService } from "./systems/player/players.service";
import "./systems/auth/auth.controller";
import { CharacterService } from "./systems/player/character/character.service";
import { tcpClient } from "./modules/tcp";
import "./systems/auth/auth.controller";
import { AuthTopics } from "@messages/topics";
// import "./systems/player/character/character.controller";
import { CharacterEditEvents } from "@shared/characterEdit/characterEdit.const";
tcpClient
  .connect()
  .then(() => {
    console.log("🚀 Game server ready with TCP Proxy connection");
  })
  .catch((error) => {
    console.error("⚠️ Failed to connect to TCP Proxy:", error);
  });

tcpClient.on("connected", () => {
  console.log("✅ TCP Proxy connection restored");
});

tcpClient.on("disconnected", () => {
  console.error("❌ TCP Proxy connection lost");
});

mp.events.add("playerJoin", (player) => {
  //@ts-ignore
  // mp.players.reloadResources();
  player.position = new mp.Vector3(-19, 16, 73);
  player.outputChatBox("Добро пожаловать, Вы подключились к серверу");
  console.log("Игрок зашёл");
  player.setVariable("staticId", player.id);
  player.setVariable("NAME", "Димооон Туду");
  player.setVariable("DRAWDISTANCE", 100);
  player.setVariable("ADMIN_CHECKWALLS", false);
  player.setVariable("visible", true);
  setTimeout(() => {
    console.log(
      `[SERVER] visible=${player.getVariable("visible")} для ${player.name}`
    );
  }, 1000);

  PlayersService.createPlayer(player);
  cefDispatchServer(player, "Router/newLocation", "auth");
  cefDispatchServer(player, "Auth/currentForm", "login");
});
serverRPC.register(
  CharacterEditEvents.characterCreationSave,
  CharacterService.characterSaveData
);
mp.events.addCommand("reloadcs", (player) => {
  //@ts-ignore
  mp.players.reloadResources();
  mp.players.forEach((player) => {
    player.call("reloadResources");
  });
  player.outputChatBox("Client side resources were reloaded for all players.");
});
serverRPC.register("player:pos", (args, info) => {
  console.log(args);
});
mp.events.add("qwer", (player: PlayerMp, ...qwe) => {
  console.log(player.id);
  console.log(...qwe);
});

serverRPC.register("getPlayerStats", async (_args, info) => {
  const player = info.player;
  return {
    id: player?.id,
    name: player?.name,
    ping: player?.ping,
  };
});

mp.events.addCommand("rpcdemo", async (player: PlayerMp) => {
  try {
    const pos = await serverRPC.callClient(player, "getCurrentPosition", []);
    console.log(pos);
    cefDispatchServer(player, "Router/newLocation", "auth");
  } catch (e: any) {
    console.log(e);
    player.outputChatBox(`RPC error: ${e.message}`);
  }
});

mp.events.addCommand("re", async (player: PlayerMp) => {
  try {
    const extendedPlayer = PlayersService.players.get(player.id);
    CharacterService.loadCharacterEdit(extendedPlayer);

    // const res = await tcpClient.request(AuthTopics.register, {
    //   email: "123f@exe.ru",
    // });
    // console.log(res);
  } catch (e: any) {
    console.log(e);
    player.outputChatBox(`RPC error: ${e.message}`); // обработка ошибок/таймаутов [web:6][web:5]
  }
});
mp.events.addCommand("rpcnotify", (player: PlayerMp) => {
  void serverRPC.callClient(
    player,
    "showNotification",
    [{ text: "Сообщение без ожидания ответа" }],
    { noRet: true }
  );
});

cefEventsOn("Auth/login", (player, payload) => {
  console.log(payload);
  console.log(payload);
  for (let item in payload) {
    console.log(item);
  }
});

// cefEventsOn("Auth/registration", async (player: IPlayer, payload: TRegData) => {
//   console.log("123");
//   CharacterService.loadCharacterEdit(player);
// });

mp.events.add("serverShutdown", async () => {
  mp.events.delayShutdown = true;
  tcpClient.disconnect();
  console.log("Отключение всех игроков...");

  mp.players.forEach((player) => {
    player.call("destroyBrowser", []);
    player.call("reset:events", []);
    console.log(`player ${player.id} вызвал destroyBrowser`);
  });

  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log("Сервер выключается...");
  mp.events.delayShutdown = false;
});

mp.events.addCommand("addColshape", (player) => {
  player.call("addColshape");
});
mp.events.addCommand("pos", (player, fullText) => {
  player.outputChatBox(JSON.stringify(player.position));
});
