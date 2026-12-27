import { and, eq, lte } from "drizzle-orm";
import { db } from "../db/index.js";
import { polls } from "../db/schema.js";

export const findPollById = async (pollId: string) => {
  return db.select().from(polls).where(eq(polls.id, pollId)).limit(1);
};

export const findAdminPollById = async (pollId: string, adminId: string) => {
  return db
    .select()
    .from(polls)
    .where(and(eq(polls.id, pollId), eq(polls.adminId, adminId)))
    .limit(1);
};

export const completePollIfExpired = async (pollId: string) => {
  const [poll] = await db
    .update(polls)
    .set({ status: "completed" })
    .where(
      and(
        eq(polls.id, pollId),
        eq(polls.status, "active"),
        lte(polls.endsAt, new Date()),
      ),
    )
    .returning({ id: polls.id });

  return Boolean(poll);
};

