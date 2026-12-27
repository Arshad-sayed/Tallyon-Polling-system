import type { Request, Response } from "express";
import { db } from "../db/index.js";
import { polls, pollsOptions, users, participants } from "../db/schema.js";
import {
  createPollSchema,
  pollIdSchema,
  participantSchema,
} from "../validators/poll.validator.js";
import { eq, and } from "drizzle-orm";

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
    const adminPolls = await db
      .select()
      .from(polls)
      .where(eq(polls.adminId, adminId));

    return res.status(200).json({
      success: true,
      polls: adminPolls,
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
    const [poll] = await db
      .select()
      .from(polls)
      .where(and(eq(polls.id, pollId), eq(polls.adminId, adminId)))
      .limit(1);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    const options = await db
      .select()
      .from(pollsOptions)
      .where(eq(pollsOptions.pollId, pollId));

    return res.status(200).json({
      success: true,
      poll: {
        ...poll,
        options,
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
    const [poll] = await db
      .select()
      .from(polls)
      .where(and(eq(polls.id, pollId), eq(polls.adminId, adminId)))
      .limit(1);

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
    const [poll] = await db
      .select()
      .from(polls)
      .where(and(eq(polls.id, pollId), eq(polls.adminId, adminId)))
      .limit(1);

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
      const [updatedPoll] = await db
        .update(polls)
        .set({ status: "completed" })
        .where(and(eq(polls.id, pollId), eq(polls.status, "active")))
        .returning({
          status: polls.status,
        });

      if (updatedPoll) {
        poll.status = updatedPoll.status;
      }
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
    const [poll] = await db
      .select()
      .from(polls)
      .where(eq(polls.id, pollId))
      .limit(1);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.status === "active" && poll.endsAt && poll.endsAt <= new Date()) {
      await db
        .update(polls)
        .set({ status: "completed" })
        .where(and(eq(polls.id, pollId), eq(polls.status, "active")));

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
      return res.status(201).json({
        success: true,
        message: "Participant registered successfully",
        participant,
      });
    }

    const [existingParticipant] = await db
      .select()
      .from(participants)
      .where(
        and(
          eq(participants.pollId, pollId),
          eq(participants.participantId, participantId),
        ),
      )
      .limit(1);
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
