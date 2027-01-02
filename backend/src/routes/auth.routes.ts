import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import {
  loginHandler,
  callbackHandler,
  logoutHandler,
  getMeHandler,
} from "../controllers/auth.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

router.get("/me", authenticate, getMeHandler);

router.get("/login", loginLimiter, loginHandler);

router.get("/callback", callbackHandler);

router.post("/logout", logoutHandler);

export default router;
