// ws/serverEvents/index.ts
import type { WebSocketServer, WebSocket } from "ws";

type SocketEvents = (wss: WebSocketServer, ws: WebSocket) => void;

export default function serverEvents(
  wss: WebSocketServer,
  socketEvents: SocketEvents,
) {
  console.log("[vite-plugin-ws] WebSocket 服务已启动，等待客户端连接...");

  wss.on("connection", (ws: WebSocket) => {
    socketEvents(wss, ws);
  });
}
