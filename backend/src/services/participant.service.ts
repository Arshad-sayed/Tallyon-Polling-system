import { and, eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { participants } from "../db/schema.js";

export const findParticipantById = async (
  pollId: string,
  participantId: string,
) => {
  const [participant] = await db
    .select()
    .from(participants)
    .where(
      and(
        eq(participants.pollId, pollId),
        eq(participants.participantId, participantId),
      ),
    );

  return participant;
};