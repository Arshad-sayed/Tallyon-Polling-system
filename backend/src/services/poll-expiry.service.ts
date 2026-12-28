import { and, eq, lte } from "drizzle-orm";
import type { Server } from "socket.io";

import { db } from "../db/index.js";
import { polls } from "../db/schema.js";
import { broadcastToPoll } from "../websockets/services/socket.service.js";
import { SOCKET_EVENTS } from "../websockets/events/socket.event.js";

export const expirePolls = async (io: Server) => {
  const expiredPolls = await db
    .update(polls)
    .set({ status: "completed" })
    .where(and(eq(polls.status, "active"), lte(polls.endsAt, new Date())))
    .returning({ id: polls.id, endsAt: polls.endsAt });

  if (expiredPolls.length > 0) {
    for (const poll of expiredPolls) {
      broadcastToPoll(io, poll.id, SOCKET_EVENTS.POLL_COMPLETED, {
        status: "completed",
        endsAt: poll.endsAt,
      });
    }

    console.log(`Automatically expired ${expiredPolls.length} poll(s)`);
  }
};

export const startPollExpiryChecker = (io:Server) => {
  const checkExpiredPolls = () => {
    expirePolls(io).catch((error) => {
      console.error("Poll expiry checker error:", error);
    });
  };

  checkExpiredPolls();

  setInterval(checkExpiredPolls, 1000);
};
