import type { Request, Response } from "express";
import { eq, and, lte } from "drizzle-orm";
import type { Server } from "socket.io";

import { db } from "../db/index.js";
import {
  polls,
  pollsOptions,
  users,
  participants,
  votes,
} from "../db/schema.js";
import {
  createPollSchema,
  pollIdSchema,
  participantSchema,
  voteSchema,
} from "../validators/poll.validator.js";

import {
  findPollById,
  findAdminPollById,
  completePollIfExpired,
  getPollResults,
  getAdminPollStats,
  getTotalParticipants,
  getAdminPollResults,
} from "../services/poll.service.js";

import { findParticipantById } from "../services/participant.service.js";
import { broadcastToPoll } from "../websockets/services/socket.service.js";
import { SOCKET_EVENTS } from "../websockets/events/socket.event.js";

export const createPoll = async (req: Request, res: Response) => {
  const validation = createPollSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "invalid poll data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const { question, duration, options } = validation.data;
  const adminId = res.locals.userId;

  try {
    const result = await db.transaction(async (tx) => {
      const [poll] = await tx
        .insert(polls)
        .values({ adminId, question, duration, status: "pending" })
        .returning();

      const createdOptions = await tx
        .insert(pollsOptions)
        .values(
          options.map((optionText) => ({
            pollId: poll.id,
            optionText,
          })),
        )
        .returning();

      return {
        ...poll,
        options: createdOptions,
      };
    });
    return res.status(201).json({
      success: true,
      message: "Poll created successfully",
      poll: result,
    });
  } catch (error) {
    console.error("Create poll error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create poll",
    });
  }
};

export const getAdminPolls = async (req: Request, res: Response) => {
  const adminId = res.locals.userId;

  try {
    const now = new Date();

    await db
      .update(polls)
      .set({ status: "completed" })
      .where(
        and(
          eq(polls.adminId, adminId),
          eq(polls.status, "active"),
          lte(polls.endsAt, now),
        ),
      );

    const adminPolls = await db
      .select()
      .from(polls)
      .where(eq(polls.adminId, adminId));

    const pollResults = await getAdminPollResults(
      adminPolls.map((poll) => poll.id),
    );

    const pollsWithResulst = adminPolls.map((poll) => {
      const results = pollResults.find((item) => item.pollId === poll.id);

      return {
        ...poll,
        totalParticipants: results?.totalParticipants ?? 0,
        totalVotes: results?.totalVotes ?? 0,
        options: results?.options ?? [],
      };
    });

    return res.status(200).json({
      success: true,
      polls: pollsWithResulst,
    });
  } catch (error) {
    console.error("Get admin polls error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch polls",
    });
  }
};

export const getPollById = async (req: Request, res: Response) => {
  const validation = pollIdSchema.safeParse(req.params.pollId);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  const pollId = validation.data;
  const adminId = res.locals.userId;

  try {
    const [poll] = await findAdminPollById(pollId, adminId);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status === "active" && poll.endsAt && poll.endsAt <= new Date()) {
      await completePollIfExpired(pollId);
      poll.status = "completed";
    }

    const [results, pollParticipants, votedParticipants] = await Promise.all([
      getPollResults(pollId),

      db
        .select({
          id: participants.id,
          name: participants.name,
          joinedAt: participants.joinedAt,
        })
        .from(participants)
        .where(eq(participants.pollId, pollId)),

      db
        .select({
          participantId: votes.participantId,
        })
        .from(votes)
        .where(eq(votes.pollId, pollId)),
    ]);

    const votedParticipantIds = new Set(
      votedParticipants.map((vote) => vote.participantId),
    );

    const participantList = pollParticipants.map((participant) => ({
      ...participant,
      hasVoted: votedParticipantIds.has(participant.id),
    }));

    return res.status(200).json({
      success: true,
      poll: {
        ...poll,
        options: results.options,
        totalParticipants: results.totalParticipants,
        totalVotes: results.totalVotes,
        participants: participantList,
      },
    });
  } catch (error) {
    console.error("Get poll by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch poll",
    });
  }
};

export const startPoll = async (req: Request, res: Response) => {
  const validation = pollIdSchema.safeParse(req.params.pollId);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  const pollId = validation.data;
  const adminId = res.locals.userId;

  try {
    const [poll] = await findAdminPollById(pollId, adminId);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending polls can be started",
      });
    }

    const startedAt = new Date();
    const endsAt = new Date(startedAt.getTime() + poll.duration * 1000);

    const [updatedPoll] = await db
      .update(polls)
      .set({ status: "active", startedAt, endsAt })
      .where(eq(polls.id, pollId))
      .returning();

    const io = req.app.get("io") as Server;

    broadcastToPoll(io, pollId, SOCKET_EVENTS.POLL_STARTED, {
      startedAt,
      endsAt,
    });

    return res.status(200).json({
      success: true,
      message: "Poll started successfully",
      poll: updatedPoll,
    });
  } catch (error) {
    console.error("Start poll error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to start poll",
    });
  }
};

export const stopPoll = async (req: Request, res: Response) => {
  const validation = pollIdSchema.safeParse(req.params.pollId);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  const pollId = validation.data;
  const adminId = res.locals.userId;

  try {
    const [poll] = await findAdminPollById(pollId, adminId);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Only active polls can be stopped",
      });
    }

    const [updatedPoll] = await db
      .update(polls)
      .set({ status: "completed", endsAt: new Date() })
      .where(eq(polls.id, pollId))
      .returning();

    const io = req.app.get("io") as Server;

    broadcastToPoll(io, pollId, SOCKET_EVENTS.POLL_STOPPED, {
      status: updatedPoll.status,
      endsAt: updatedPoll.endsAt,
    });

    return res.status(200).json({
      success: true,
      message: "Poll stopped successfully",
      poll: updatedPoll,
    });
  } catch (error) {
    console.error("Stop poll error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to stop poll",
    });
  }
};

export const getPublicPoll = async (req: Request, res: Response) => {
  const validation = pollIdSchema.safeParse(req.params.pollId);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  const pollId = validation.data;

  try {
    const [poll] = await db
      .select({
        id: polls.id,
        question: polls.question,
        status: polls.status,
        duration: polls.duration,
        startedAt: polls.startedAt,
        endsAt: polls.endsAt,
        hostName: users.name,
      })
      .from(polls)
      .innerJoin(users, eq(polls.adminId, users.id))
      .where(eq(polls.id, pollId))
      .limit(1);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status === "active" && poll.endsAt && poll.endsAt <= new Date()) {
      await completePollIfExpired(pollId);
      poll.status = "completed";
    }

    const options = await db
      .select({
        id: pollsOptions.id,
        optionText: pollsOptions.optionText,
      })
      .from(pollsOptions)
      .where(eq(pollsOptions.pollId, pollId));

    return res.status(200).json({
      success: true,
      message:
        poll.status === "completed"
          ? "This poll has ended"
          : "Poll fetched successfully",
      poll: {
        ...poll,
        options,
      },
    });
  } catch (error) {
    console.error("Get public poll error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch public poll",
    });
  }
};

export const registerParticipant = async (req: Request, res: Response) => {
  const pollValidation = pollIdSchema.safeParse(req.params.pollId);

  if (!pollValidation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  const validation = participantSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid participant data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const pollId = pollValidation.data;
  const { name, participantId } = validation.data;

  try {
    const [poll] = await findPollById(pollId);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status === "active" && poll.endsAt && poll.endsAt <= new Date()) {
      await completePollIfExpired(pollId);

      return res.status(400).json({
        success: false,
        message: "This poll has ended",
      });
    }

    if (poll.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "This poll has ended",
      });
    }

    const [participant] = await db
      .insert(participants)
      .values({ pollId, participantId, name })
      .onConflictDoNothing()
      .returning();

    if (participant) {
      const io = req.app.get("io") as Server;

      const totalParticipants = await getTotalParticipants(pollId);

      broadcastToPoll(io, pollId, SOCKET_EVENTS.PARTICIPANT_JOINED, {
        totalParticipants,
      });

      return res.status(201).json({
        success: true,
        message: "Participant registered successfully",
        participant,
      });
    }

    const existingParticipant = await findParticipantById(
      pollId,
      participantId,
    );

    return res.status(200).json({
      success: true,
      message: "Participant already registered",
      participant: existingParticipant,
    });
  } catch (error) {
    console.error("Register participant error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to register participant",
    });
  }
};

export const submitVote = async (req: Request, res: Response) => {
  const pollValidation = pollIdSchema.safeParse(req.params.pollId);

  if (!pollValidation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }
  const validation = voteSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid vote data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const pollId = pollValidation.data;
  const { participantId, optionId } = validation.data;

  try {
    const [poll] = await findPollById(pollId);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status === "active" && poll.endsAt && poll.endsAt <= new Date()) {
      await completePollIfExpired(pollId);

      return res.status(400).json({
        success: false,
        message: "This poll has ended",
      });
    }

    if (poll.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Poll is not active",
      });
    }

    const participant = await findParticipantById(pollId, participantId);

    if (!participant) {
      return res.status(404).json({
        success: false,
        message: "Participant not registered",
      });
    }

    const [option] = await db
      .select()
      .from(pollsOptions)
      .where(
        and(eq(pollsOptions.id, optionId), eq(pollsOptions.pollId, pollId)),
      )
      .limit(1);

    if (!option) {
      return res.status(400).json({
        success: false,
        message: "Invalid option for this poll",
      });
    }

    const [vote] = await db
      .insert(votes)
      .values({
        pollId,
        optionId,
        participantId: participant.id,
      })
      .onConflictDoNothing()
      .returning();

    if (!vote) {
      return res.status(409).json({
        success: false,
        message: "You have already voted",
      });
    }

    const io = req.app.get("io") as Server;

    const results = await getPollResults(pollId);

    broadcastToPoll(io, pollId, SOCKET_EVENTS.VOTE_UPDATED, results);

    return res.status(201).json({
      success: true,
      message: "Vote submitted successfully",
      vote,
    });
  } catch (error) {
    console.error("Submit vote error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit vote",
    });
  }
};

export const getPollResultHandler = async (req: Request, res: Response) => {
  const validation = pollIdSchema.safeParse(req.params.pollId);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid poll ID",
    });
  }

  try {
    const [poll] = await findPollById(validation.data);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }
    const results = await getPollResults(validation.data);

    return res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    console.error("Get poll results error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch poll results",
    });
  }
};

export const getAdminPollStatsHandler = async (req: Request, res: Response) => {
  const adminId = res.locals.userId;

  try {
    const now = new Date();

    await db
      .update(polls)
      .set({ status: "completed" })
      .where(
        and(
          eq(polls.adminId, adminId),
          eq(polls.status, "active"),
          lte(polls.endsAt, now),
        ),
      );

    const stats = await getAdminPollStats(adminId);
    return res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error("Get admin poll stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch poll statistics",
    });
  }
};
