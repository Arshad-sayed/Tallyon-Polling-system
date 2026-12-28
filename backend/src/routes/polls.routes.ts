import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { createPollLimiter, voteLimiter } from "../middleware/ratelimiter.js";
import {
  createPoll,
  getAdminPolls,
  getPollById,
  startPoll,
  stopPoll,
  getPublicPoll,
  registerParticipant,
  submitVote,
  getPollResultHandler,
  getAdminPollStatsHandler,
} from "../controllers/poll.controller.js";

const router = Router();

router.post("/", authenticate, createPollLimiter, createPoll);
router.get("/", authenticate, getAdminPolls);
router.get("/stats", authenticate, getAdminPollStatsHandler);
router.get("/:pollId", authenticate, getPollById);
router.post("/:pollId/start", authenticate, startPoll);
router.post("/:pollId/stop", authenticate, stopPoll);
router.get("/:pollId/public", getPublicPoll);
router.get("/:pollId/results", getPollResultHandler);
router.post("/:pollId/participants", registerParticipant);
router.post("/:pollId/votes", voteLimiter, submitVote);

export default router;
