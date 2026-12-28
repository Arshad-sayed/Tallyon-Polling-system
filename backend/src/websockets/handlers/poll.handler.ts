import type { Socket } from "socket.io";
import { findPollById } from "../../services/poll.service.js";
import { joinPollRoom, leavePollRoom } from "../services/room.service.js";
import { pollIdSchema } from "../../validators/poll.validator.js";
import { SOCKET_EVENTS } from "../events/socket.event.js";

export const registerPollHandlers = (socket: Socket) => {
  socket.on(SOCKET_EVENTS.POLL_JOIN, async (payload, callback) => {
    const validation = pollIdSchema.safeParse(payload?.pollId);

    if (!validation.success) {
      return callback?.({
        success: false,
        message: "Invalid poll ID",
      });
    }

    try {
      const [poll] = await findPollById(validation.data);

      if (!poll) {
        return callback?.({
          success: false,
          message: "Poll not found",
        });
      }

      await joinPollRoom(socket, validation.data);

      return callback?.({
        success: true,
        message: "Joined poll room successfully",
      });
    } catch (error) {
      console.error("Poll room join error:", error);

      return callback?.({
        success: false,
        message: "Failed to join poll room",
      });
    }
  });

  socket.on(SOCKET_EVENTS.POLL_LEAVE, async (payload, callback) => {
    const validation = pollIdSchema.safeParse(payload?.pollId);

    if (!validation.success) {
      return callback?.({
        success: false,
        message: "Invalid poll ID",
      });
    }

    try {
      await leavePollRoom(socket, validation.data);

      return callback?.({
        success: true,
        message: "Left poll room successfully",
      });
    } catch (error) {
      console.error("Poll room leave error:", error);

      return callback?.({
        success: false,
        message: "Failed to leave poll room",
      });
    }
  });
};
