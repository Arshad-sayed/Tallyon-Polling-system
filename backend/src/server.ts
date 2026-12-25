// Entry poinnt of the backend root

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { sql } from "drizzle-orm";

import pollRoutes from "./routes/polls.routes.js";
import { db } from "./db/index.js";

const PORT = process.env.PORT ?? 8000;
const app = express();

app.use(express.json());

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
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
      message: "server is up and running",
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// POLLS routes
app.use("/api/polls", pollRoutes);

app.listen(PORT, () => {
  console.log(`server is up and running on PORT:${PORT}`);
});
