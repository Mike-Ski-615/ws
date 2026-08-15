# vite-plugin-ws

一个把 WebSocket Server 挂载到 Vite 开发服务器上的轻量插件，内置默认连接日志和浏览器端客户端实例。

## 特性

- 在 Vite `configureServer` 阶段创建 `WebSocketServer`
- 默认监听 `/ws` 路径
- 自动处理 `connection` / `error` / `close`
- 支持注入自定义 `serverEvents` 与 `socketEvents`
- 附带可直接使用的客户端 `ws`

## 安装

```bash
npm install vite-plugin-ws
```

也可以直接从 GitHub 安装：

```bash
npm install github:Mike-Ski-615/ws
```

## Vite 配置

```ts
import { defineConfig } from "vite";
import { webSocket } from "vite-plugin-ws";

export default defineConfig({
  plugins: [webSocket()],
});
```

插件默认提供基础日志：服务启动、客户端连接、客户端错误、客户端断开。

## 自定义事件

```ts
import { defineConfig } from "vite";
import { webSocket } from "vite-plugin-ws";
import type { WebSocketPluginOptions } from "vite-plugin-ws";

const options: WebSocketPluginOptions = {
  serverEvents(wss, socketEvents) {
    wss.on("connection", (ws) => {
      socketEvents(wss, ws);
    });
  },

  socketEvents(wss, ws) {
    ws.on("message", (message) => {
      console.log(`[ws] message: ${message.toString()}`);
      wss.clients.forEach((client) => {
        if (client.readyState === ws.OPEN) {
          client.send(message);
        }
      });
    });
  },
};

export default defineConfig({
  plugins: [webSocket(options)],
});
```

## 客户端用法

```ts
import { ws } from "vite-plugin-ws/client";

ws.onopen = () => {
  ws.send("Hello, WebSocket!");
};

ws.onmessage = (event) => {
  console.log(event.data);
};
```

客户端连接地址通过 Vite 环境变量配置：

```env
VITE_WS_URL=ws://localhost:3000/ws
```

未设置时默认连接 `ws://localhost:3000/ws`。

## 目录结构

```text
├── server.ts          # Vite 插件入口
├── client.ts          # WebSocket 客户端实例
├── types.ts           # 插件类型定义
├── serverEvents/      # 服务端默认事件
└── socketEvents/      # 客户端默认事件
```
