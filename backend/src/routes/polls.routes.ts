import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { createPollLimiter } from "../middleware/ratelimiter.js";
import {
  createPoll,
  getAdminPolls,
  getPollById,
  startPoll,
  stopPoll,
  getPublicPoll,
  registerParticipant,
} from "../controllers/poll.controller.js";

const router = Router();

router.post("/", authenticate, createPollLimiter, createPoll);
router.get("/", authenticate, getAdminPolls);
router.get("/:pollId", authenticate, getPollById);
router.post("/:pollId/start", authenticate, startPoll);
router.post("/:pollId/stop", authenticate, stopPoll);
router.get("/:pollId/public", getPublicPoll);
router.post("/:pollId/participants", registerParticipant);

export default router;
