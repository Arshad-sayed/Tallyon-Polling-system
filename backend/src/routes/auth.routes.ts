import { Router } from "express";
import {
  loginHandler,
  callbackHandler,
  logoutHandler,
  getMeHandler,
  
} from "../controllers/auth.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/me", authenticate, getMeHandler);

router.get("/login", loginHandler);

router.get("/callback", callbackHandler);

router.post("/logout", logoutHandler);

export default router;
