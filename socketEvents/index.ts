// ws/socketEvents/index.ts
import type { WebSocketServer, WebSocket } from "ws";

export default function socketEvents(_wss: WebSocketServer, ws: WebSocket) {
  console.log("[vite-plugin-ws] 客户端已连接。");

  ws.on("error", (error) => {
    console.error(`[vite-plugin-ws] 客户端错误：${error.message}`);
  });

  ws.on("close", (code, reason) => {
    console.log(
      `[vite-plugin-ws] 客户端已断开（code：${code}，reason：${reason.toString()}）`,
    );
  });
}
