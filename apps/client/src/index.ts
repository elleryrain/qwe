import "./modules/bootstrap";
import "./utils/cefDispatchClient";
import "./modules/cursor/cursor.keybinds";

import "./utils/webview";
import { clientRPC } from "./modules/rpc";
import { mainWebview } from "./utils/webview";
import "./modules/characterEdit/index";
// client_packages/gamemode/index.ts

import { ColshapeVisualFactory } from "./modules/entities/colshape";
import { NpcColshapeVisualFactory } from "./modules/entities/npc";
import { DialogsTypes } from "@shared/npcDialog/npcDialog.const";
import { DialogConfig } from "./modules/player/npcDialog/npcDialog.config";
import { CharacterEditEvents } from "@shared/characterEdit/characterEdit.const";

function sendDialogConfig(type: keyof typeof DialogsTypes, ...args: string[]) {
  try {
    const config = DialogConfig[type];
    if (!config) throw new Error(`Cannot find config by dialog type: ${type}`);
    const emplMessage =
      typeof config.employerMessage == "function"
        ? config.employerMessage(...args)
        : config.employerMessage;
    cefDispatchClient("HUD/openDialogWindow", true);

    cefDispatchClient("HUD/interlocutor", config.interlocutor);

    cefDispatchClient("HUD/post", config.post);

    cefDispatchClient("HUD/employerMessage", emplMessage);

    cefDispatchClient("HUD/answers", config.answers);
  } catch (error) {
    console.error(`❌ Error in sendDialogConfig: `, error);
    return null;
  }
}

function getRandomColor(): [number, number, number, number] {
  return [
    Math.floor(Math.random() * 256), // R
    Math.floor(Math.random() * 256), // G
    Math.floor(Math.random() * 256), // B
    100 + Math.floor(Math.random() * 156), // Alpha (чуть выше прозрачности)
  ];
}

function getRandomText(): string {
  const texts = [
    "КОЛШЕЙП",
    "ЗОНА",
    "ПРИВЕТ!",
    "RANDOM",
    "КВЕСТ",
    "МАГАЗИН",
    "СЕКРЕТ",
    "СПАВН",
    "POINT",
    "МИНИГАРАЖ",
  ];
  return texts[Math.floor(Math.random() * texts.length)];
}

const colshapeFactory = new ColshapeVisualFactory();
const npcColshapeFactory = new NpcColshapeVisualFactory();

mp.events.add("resourceStart", () => {
  // Создаем колшейпы
});

mp.events.add("reloadResources", () => {
  colshapeFactory.destroyAll();
  npcColshapeFactory.destroyAll();
});

mp.nametags.enabled = false;
mpClient.events.add("playerReady", () => {
  npcColshapeFactory.create({
    id: "npc-medic-zone",
    npcId: "medic_001",
    npcModel: "s_m_m_doctor_01",
    npcHeading: 45,
    position: new mp.Vector3(-14, 15, 71.38),
    radius: 8,
    dimension: 0,
    markerColor: [255, 255, 0, 140],
    labelText: "МЕДИК",
    labelColor: [0, 255, 0, 180],
    labelFontSize: 20,
    labelOffsetCenter: { x: 0, y: 0, z: 3 },
    blip: {
      sprite: 280,
      color: 5,
      name: "Медик",
      scale: 1,
    },
  });
  mp.events.add("render", () => {
    mp.game.graphics.setDrawOrigin(-32, 19, 73, 0);
    mp.game.ui.setTextEntry("STRING");
    mp.game.ui.addTextComponentSubstringPlayerName("Hello!");
    mp.game.graphics.drawRect(0, 0, 0.1, 0.1, 0, 255, 0, 100, true);
    mp.game.ui.drawText(0, 0, 1);
    mp.game.graphics.clearDrawOrigin();
  });
  colshapeFactory.createBatch([
    {
      id: "zone-1",
      position: new mp.Vector3(20, 20, 70),
      radius: 5,
      dimension: 0,
      markerColor: [0, 0, 255, 100],
      labelText: "ГАРАЖ",
      labelColor: [255, 0, 0, 100],
      labelFontSize: 20,
      labelOffsetCenter: { x: 0, y: 0, z: 4 },
      blip: {
        sprite: 357, // Garage icon
        color: 3, // Синий
        name: "Гараж",
        scale: 1,
      },
    },
    // {
    //   id: "zone-2",
    //   position: new mp.Vector3(-20, 30, 70),
    //   radius: 10,
    //   dimension: 0,
    //   markerColor: [0, 255, 0, 100],
    //   labelText: "АЗС",
    //   labelColor: [0, 0, 255, 100],
    //   labelFontSize: 25,
    //   labelOffsetCenter: { x: 3, y: 0, z: 2 },
    //   blip: {
    //     sprite: 361, // Fuel station icon
    //     color: 2, // Зелёный
    //     name: "АЗС",
    //     scale: 1,
    //   },
    // },s
  ]);
  mp.console.logInfo("Колшейпы и блипы созданы");

  mp.console.logInfo("123");
  // cefDispatchClient("Router/newLocation", "auth");
});

mp.events.add("entityStreamIn", (entity) => {
  if (entity.type === "player") {
    const visible = entity.getVariable("visible");
    const staticId = entity.getVariable("staticId");

    mp.console.logInfo(
      `[CLIENT] Игрок ${entity.id} (${staticId}) застримился. visible=${visible}`
    );

    if (visible === false) {
      entity.setAlpha(0); // например, скрыть игрока
    }
  }
});
mp.events.add("reset:events", () => {
  mp.events.remove("render");
  mp.console.logInfo("Эвенты render удалены");
});
mp.events.add("entityStreamOut", (entity) => {
  if (entity.type === "player") {
    mp.console.logInfo(`[CLIENT] Игрок ${entity.id} вышел из стрима`);
  }
});

mp.events.add("addColshape", () => {
  const id = "zone-" + Math.floor(Math.random() * 10000);
  const pos = mp.players.local.position;
  const radius = Math.floor(3 + Math.random() * 4);

  const color = getRandomColor();
  const text = getRandomText();
  const labelFontSize = 10 + Math.floor(Math.random() * 25);

  // random blip:
  const blipInfo = {
    sprite: 1 + Math.floor(Math.random() * 600),
    color: Math.floor(Math.random() * 85),
    name: text,
    scale: 0.8 + Math.random() * 1.5,
  };

  colshapeFactory.create({
    id,
    position: new mp.Vector3(pos.x, pos.y, pos.z),
    radius,
    dimension: 0,
    markerColor: color,
    labelText: text,
    labelColor: color,
    labelFontSize,
    labelOffsetCenter: {
      x: 0,
      y: 0,
      z: Math.floor(Math.random() * 5),
    },
    blip: blipInfo,
  });

  mp.console.logInfo(
    `[addColshape] zone создан: id=${id}, pos=[${pos.x}, ${pos.y}, ${pos.z}], label=${text}`
  );
});

// Проверим локального игрока, когда всё готово
mp.events.add("render", () => {
  const localPlayer = mp.players.local;
  const visible = localPlayer.getVariable("visible");

  if (typeof visible !== "undefined") {
    mp.game.graphics.drawText(`visible: ${visible}`, [0.5, 0.9], {
      font: 4,
      color: [255, 255, 255, 180],
      scale: [0.35, 0.35],
      outline: true,
      centre: true,
    });
  }
});
mp.events.add("playerQuit", () => {
  mp.console.logInfo("222");
  mp.console.logInfo("browser was destroyed");
  if (mainWebview) mainWebview.destroy();
});

mpClient.onRpc("getCurrentPosition", () => {
  const pos = mp.players.local.position;
  return { x: pos.x, y: pos.y, z: pos.z };
});

mpClient.keys.bind(0x2e, false, () => {
  cefDispatchClient("Router/newLocation", "hud");
});

mpClient.keys.bind(0x39, false, () => {
  mpClient.events.call("destroyBrowser");
});

mpClient.onRpc("showNotification", ({ text }: { text: string }) => {
  mp.gui.chat.push(`NOTIFY: ${text}`);
});
// mpClient.events.add("render", () => {
//   mp.gui.chat.push(JSON.stringify(mp.players.local.position));
// });
mpClient.keys.bind(0x75 /* F6 */, false, async () => {
  mp.console.clear();
  mp.console.logInfo(JSON.stringify(mp.players.local.position));
});

mpClient.onRpc("cefDispatchRpc", async (eventName, rpcTimeout, payload) => {
  mpClient.console.logInfo("cefDispatchRpc: eventName" + eventName);
  mpClient.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
  mpClient.console.logInfo("cefDispatchRpc: payload" + payload);
  return await new Promise<any>((resolve, reject) => {
    if (rpcTimeout) {
      setTimeout(() => {
        resolve(null);
      }, rpcTimeout);
    }
    mpClient.console.logInfo("cefDispatchRpc: eventName" + eventName);
    mpClient.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
    mpClient.console.logInfo("cefDispatchRpc: payload" + payload);
    // Функция проверки валидности JSON
    const isValidJSON = (str: any): boolean => {
      if (typeof str !== "string") return false;
      try {
        JSON.parse(str);
        return true;
      } catch (e) {
        return false;
      }
    };

    // Парсим payload, если это JSON-строка
    const parsedPayload = isValidJSON(payload) ? JSON.parse(payload) : payload;

    mpClient.console.logInfo("cefDispatchRpc: eventName" + eventName);
    mpClient.console.logInfo("cefDispatchRpc: rpcTimeout" + rpcTimeout);
    mpClient.console.logInfo(
      "cefDispatchRpc: parsedPayload" + JSON.stringify(parsedPayload)
    );

    mainWebview.call(eventName, parsedPayload);
  });
});

mp.keys.bind(0x4d /* F7 */, false, () => {
  mp.console.logInfo("зашёл");
  mainWebview.call("Rpc/cefCurrentForm", "auth");
  // cefDispatchClient("HUD/interactionModal", {
  //   keyText: "E",
  //   description: "Нажмите кнопку взаимодействия",
  // });
});
mp.keys.bind(0x4e /* F6 */, false, () => {
  mp.console.logInfo("вышел");
  // cefDispatchClient("HUD/interactionModal", null);
  // sendDialogConfig("Default");
});

mpClient.events.add("Personal/submitPlayer", async (data) => {
  const personData = {
    first_name: data.FirstName,
    last_name: data.LastName,
    age: data.Age,
  };
  const result = await mpClient.emitRpc(
    CharacterEditEvents.characterCreationSave,
    { ...personData }
  );
  mp.console.logInfo(JSON.stringify(result, null, 2));
  // altClient.emitServer(spawnScreenEvents.open);
});
