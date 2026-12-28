import type { Server } from "socket.io";
import { SOCKET_EVENTS } from "../events/socket.event.js";
import { registerPollHandlers } from "./poll.handler.js";

export const registerConnectionHandlers = (io: Server) => {
  io.on(SOCKET_EVENTS.CONNECTION, (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    registerPollHandlers(socket);

    socket.on(SOCKET_EVENTS.DISCONNECT, (reason) => {
      console.log(`Socket disconnected: ${socket.id}`, reason);
    });
  });
};
