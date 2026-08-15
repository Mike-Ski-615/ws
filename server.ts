// ws/server.ts
import { WebSocketServer } from "ws";
import type { Plugin, ViteDevServer } from "vite";

import serverEvents from "./serverEvents";
import socketEvents from "./socketEvents";

import type { WebSocketPluginOptions } from "./types";

export default function webSocket(
  options: WebSocketPluginOptions = { serverEvents, socketEvents },
): Plugin {
  return {
    name: "ws",

    configureServer(server: ViteDevServer) {
      const defaults = {
        serverEvents,
        socketEvents,
      };

      const merged = {
        ...defaults,
        ...options,
      };

      const wss = new WebSocketServer({ noServer: true });

      console.log("[vite-plugin-ws] WebSocket 已挂载到 Vite 开发服务器。");

      server.httpServer!.on("upgrade", (req, socket, head) => {
        const { pathname } = new URL(req.url, "http://localhost");

        if (pathname !== "/ws") return;

        wss.handleUpgrade(req, socket, head, (ws) => {
          wss.emit("connection", ws, req);
        });
      });

      server.httpServer!.on("close", () => {
        wss.close();
      });

      merged.serverEvents(wss, merged.socketEvents);
    },
  };
}
