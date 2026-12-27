import { z } from "zod";

export const createPollSchema = z.object({
  question: z.string().trim().min(1, "Question is required"),

  duration: z
    .number()
    .int("duration must be an integer")
    .positive("Duration must be greated than zero")
    .max(300, "Maximum poll duration is 300 seconds"),

  options: z
    .array(z.string().trim().min(1, "Option cannot be empty"))
    .length(2, "A poll must have exactly two options"),
});

export const pollIdSchema = z.string().uuid("Invalid poll ID");

export const participantSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(20, "Name cannot exceed 20 characters "),

  participantId: z.string().uuid("Invalid participant ID"),
});

export const voteSchema = z.object({
  participantId: z.string().uuid("Invalid participant ID"),
  optionId: z.string().uuid("Invalid option ID"),
});
