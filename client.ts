// ws/client.ts

export const ws = new WebSocket(
  import.meta.env.VITE_WS_URL ?? "ws://localhost:3000/ws",
);
