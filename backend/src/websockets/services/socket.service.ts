import type { Server } from "socket.io";
import { getPollRoomName } from "./room.service.js";

export const broadcastToPoll = (
  io: Server,
  pollId: string,
  event: string,
  data: unknown,
) => {
  io.to(getPollRoomName(pollId)).emit(event, data);
};
