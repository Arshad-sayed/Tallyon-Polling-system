import type { Socket } from "socket.io";

export const getPollRoomName = (pollId: string) => {
  return `poll:${pollId}`;
};

export const joinPollRoom = (socket: Socket, pollId: string) => {
  return socket.join(getPollRoomName(pollId));
};

export const leavePollRoom = (socket: Socket, pollId: string) => {
  return socket.leave(getPollRoomName(pollId));
};