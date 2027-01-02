import { and, eq, lte, count, inArray } from "drizzle-orm";
import { db } from "../db/index.js";
import { polls, participants, pollsOptions, votes } from "../db/schema.js";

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

export const getTotalParticipants = async (pollId: string) => {
  const [result] = await db
    .select({ total: count() })
    .from(participants)
    .where(eq(participants.pollId, pollId));

  return result.total;
};

export const getTotalVotes = async (pollId: string) => {
  const [result] = await db
    .select({ total: count() })
    .from(votes)
    .where(eq(votes.pollId, pollId));

  return result.total;
};

export const getOptionVoteCounts = async (pollId: string) => {
  return db
    .select({
      optionId: votes.optionId,
      total: count(),
    })
    .from(votes)
    .where(eq(votes.pollId, pollId))
    .groupBy(votes.optionId);
};

export const getPollOptions = async (pollId: string) => {
  return db
    .select({
      id: pollsOptions.id,
      text: pollsOptions.optionText,
    })
    .from(pollsOptions)
    .where(eq(pollsOptions.pollId, pollId));
};

export const getPollResults = async (pollId: string) => {
  const [totalParticipants, totalVotes, optionVoteCounts, options] =
    await Promise.all([
      getTotalParticipants(pollId),
      getTotalVotes(pollId),
      getOptionVoteCounts(pollId),
      getPollOptions(pollId),
    ]);

  return {
    totalParticipants,
    totalVotes,
    options: options.map((option) => {
      const votes =
        optionVoteCounts.find((item) => item.optionId === option.id)?.total ??
        0;

      return {
        ...option,
        votes,
        percentage:
          totalVotes === 0
            ? 0
            : Number(((votes / totalVotes) * 100).toFixed(2)),
      };
    }),
  };
};

export const getAdminPollStats = async (adminId: string) => {
  const pollCount = await db
    .select({ status: polls.status, total: count() })
    .from(polls)
    .where(eq(polls.adminId, adminId))
    .groupBy(polls.status);

  const stats = {
    totalHosted: 0,
    active: 0,
    pending: 0,
    completed: 0,
  };

  for (const poll of pollCount) {
    stats.totalHosted += poll.total;

    if (
      poll.status === "active" ||
      poll.status === "pending" ||
      poll.status === "completed"
    ) {
      stats[poll.status] = poll.total;
    }
  }

  return stats;
};

export const getAdminPollResults = async (pollIds: string[]) => {
  if (pollIds.length === 0) return [];

  const [participantCounts, voteCounts, optionVoteCounts, options] =
    await Promise.all([
      db
        .select({ pollId: participants.pollId, total: count() })
        .from(participants)
        .where(inArray(participants.pollId, pollIds))
        .groupBy(participants.pollId),

      db
        .select({
          pollId: votes.pollId,
          total: count(),
        })
        .from(votes)
        .where(inArray(votes.pollId, pollIds))
        .groupBy(votes.pollId),

      db
        .select({
          pollId: votes.pollId,
          optionId: votes.optionId,
          total: count(),
        })
        .from(votes)
        .where(inArray(votes.pollId, pollIds))
        .groupBy(votes.pollId, votes.optionId),

      db
        .select({
          id: pollsOptions.id,
          pollId: pollsOptions.pollId,
          text: pollsOptions.optionText,
        })
        .from(pollsOptions)
        .where(inArray(pollsOptions.pollId, pollIds)),
    ]);

  return pollIds.map((pollId) => {
    const totalParticipants =
      participantCounts.find((item) => item.pollId === pollId)?.total ?? 0;

    const totalVotes =
      voteCounts.find((item) => item.pollId === pollId)?.total ?? 0;

    const pollsOptions = options
      .filter((option) => option.pollId === pollId)
      .map((option) => {
        const votes =
          optionVoteCounts.find(
            (item) => item.pollId === pollId && item.optionId === option.id,
          )?.total ?? 0;

        return {
          ...option,
          votes,
          percentage:
            totalVotes === 0
              ? 0
              : Number(((votes / totalVotes) * 100).toFixed(2)),
        };
      });

    return {
      pollId,
      totalParticipants,
      totalVotes,
      options: pollsOptions,
    };
  });
};
