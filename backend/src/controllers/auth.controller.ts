import type { Request, Response } from "express";
import { createSession, deleteSession } from "../services/auth.service.js";

export const loginHandler = (req: Request, res: Response) => {
  const AUTHBASE_URL = process.env.AUTHBASE_URL;
  const CLIENT_ID = process.env.CLIENT_ID;

  if (!AUTHBASE_URL || !CLIENT_ID) {
    return res.status(500).json({
      success: false,
      message: "Authbase configuration is missing",
    });
  }

  const loginUrl = `${AUTHBASE_URL}/o/authenticate?client_id=${encodeURIComponent(CLIENT_ID)}`;

  return res.redirect(loginUrl);
};

export const callbackHandler = async (req: Request, res: Response) => {
  const { code } = req.query;

  if (!code || typeof code !== "string") {
    return res.status(400).json({
      success: false,
      message: "Authorization code is missing",
    });
  }

  const AUTHBASE_URL = process.env.AUTHBASE_URL;
  const CLIENT_SECRET = process.env.CLIENT_SECRET;

  if (!AUTHBASE_URL || !CLIENT_SECRET) {
    return res.status(500).json({
      success: false,
      message: "Authbase configuration is missing",
    });
  }

  try {
    const tokenResponse = await fetch(`${AUTHBASE_URL}/o/tokeninfo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        client_secret: CLIENT_SECRET,
      }),
    });

    const tokens = await tokenResponse.json();

    if (!tokenResponse.ok) {
      return res.status(tokenResponse.status).json(tokens);
    }

    const userResponse = await fetch(`${AUTHBASE_URL}/o/userinfo`, {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    });

    const user = await userResponse.json();

    if (!userResponse.ok) {
      return res.status(userResponse.status).json(user);
    }

    const sessionToken = await createSession(user.sub, user.name);

    res.cookie("sessionId", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.redirect(process.env.FRONTEND_URL || "http://localhost:5173");
  } catch (error) {
    console.error("Authbase callback error:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed",
    });
  }
};

export const logoutHandler = async (req: Request, res: Response) => {
  const sessionToken = req.cookies?.sessionId;

  if (sessionToken) {
    await deleteSession(sessionToken);
  }

  res.clearCookie("sessionId", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

export const getMeHandler = (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    userId: res.locals.userId,
  });
};
