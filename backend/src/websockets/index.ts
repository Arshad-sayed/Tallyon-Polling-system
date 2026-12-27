import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { registerConnectionHandlers } from "./handlers/connection.handler.js";

export const initializeSocket = (httpServer: HttpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  registerConnectionHandlers(io);

  return io;
};
