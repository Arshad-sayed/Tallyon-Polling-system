import { and, eq, lte } from "drizzle-orm";
import { db } from "../db/index.js";
import { polls } from "../db/schema.js";

export const expirePolls = async () => {
  const expiredPolls = await db
    .update(polls)
    .set({ status: "completed" })
    .where(
      and(
        eq(polls.status, "active"),
        lte(polls.endsAt, new Date()),
      ),
    )
    .returning({ id: polls.id });

  if (expiredPolls.length > 0) {
    console.log(`Automatically expired ${expiredPolls.length} poll(s)`);
  }
};

export const startPollExpiryChecker = () => {
  const checkExpiredPolls = () => {
    expirePolls().catch((error) => {
      console.error("Poll expiry checker error:", error);
    });
  };

  checkExpiredPolls();

  setInterval(checkExpiredPolls, 1000);
};