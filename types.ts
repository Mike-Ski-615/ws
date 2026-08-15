// ws/types.ts
import type { WebSocketServer, WebSocket } from "ws";

type SocketEvents = (wss: WebSocketServer, ws: WebSocket) => void;

type ServerEvents = (
  wss: WebSocketServer,
  socketEvents: SocketEvents,
) => void;

export interface WebSocketPluginOptions {
  serverEvents: ServerEvents;
  socketEvents: SocketEvents;
}
