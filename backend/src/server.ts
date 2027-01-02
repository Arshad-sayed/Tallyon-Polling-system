// Entry poinnt of the backend root

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { sql } from "drizzle-orm";
import cookieParser from "cookie-parser";
import { createServer } from "node:http";

import pollRoutes from "./routes/polls.routes.js";
import { db } from "./db/index.js";
import authRoutes from "./routes/auth.routes.js";
import { startPollExpiryChecker } from "./services/poll-expiry.service.js";
import { initializeSocket } from "./websockets/index.js";

const PORT = process.env.PORT ?? 8000;
const app = express();

app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());

app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skip: (req) =>
      req.path === "/api/auth/callback" || req.path === "/api/auth/login",
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  }),
);

app.get("/health", async (req, res) => {
  try {
    await db.execute(sql`SELECT 1`);
    res.status(200).json({
      success: true,
      message: "server and DATABASE are healthy",
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// auth routes

app.use("/api/auth", authRoutes);
// POLLS routes
app.use("/api/polls", pollRoutes);

const httpServer = createServer(app);

const io = initializeSocket(httpServer);
app.set("io", io);

httpServer.listen(PORT, () => {
  console.log(`server is up and running on PORT:${PORT}`);
  startPollExpiryChecker(io);
});
