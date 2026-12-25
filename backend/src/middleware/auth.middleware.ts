import type { Request, Response, NextFunction } from "express";
import { verifySession } from "../services/auth.service.js";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const sessionToken = req.cookies?.sessionId;

    if (!sessionToken) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const userId = await verifySession(sessionToken);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired session",
      });
    }

    res.locals.userId = userId;
    next();
  } catch (error) {
    next(error);
  }
};
