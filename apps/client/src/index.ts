import "./modules/bootstrap";
import "./utils/cefDispatchClient";
import "./modules/cursor/cursor.keybinds";

import "./utils/webview";
import { clientRPC } from "./modules/rpc";

mpClient.events.add("joinedBlya", () => {
  cefDispatchClient("Router/newLocation", "hud");
});

mpClient.onRpc("getCurrentPosition", () => {
  const pos = mp.players.local.position;
  return { x: pos.x, y: pos.y, z: pos.z };
});
mpClient.keys.bind(0x08, false, () => {
  cefDispatchClient("Router/newLocation", "hud");
});
mpClient.onRpc("showNotification", ({ text }: { text: string }) => {
  mp.gui.chat.push(`NOTIFY: ${text}`);
});

mpClient.keys.bind(0x75 /* F6 */, false, async () => {
  try {
    const stats = await clientRPC.callServer<{
      id: number;
      name: string;
      ping: number;
    }>("getPlayerStats");
    mp.gui.chat.push(
      `ID: ${stats?.id} | Name: ${stats?.name} | Ping: ${stats?.ping}`
    );
  } catch (e: any) {
    mp.gui.chat.push(`RPC error: ${e.message}`);
  }
});
