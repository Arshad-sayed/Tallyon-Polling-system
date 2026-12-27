import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name"),
  authbaseSub: varchar("authbase_sub").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const polls = pgTable("polls", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminId: uuid("admin_id")
    .notNull()
    .references(() => users.id),

  question: varchar("question").notNull(),
  status: varchar("status").notNull(),
  duration: integer("duration").notNull(),

  startedAt: timestamp("started_at"),
  endsAt: timestamp("ends_at"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pollsOptions = pgTable("polls_options", {
  id: uuid("id").primaryKey().defaultRandom(),

  pollId: uuid("poll_id")
    .notNull()
    .references(() => polls.id),

  optionText: varchar("option_text").notNull(),
});

export const votes = pgTable(
  "votes",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    pollId: uuid("poll_id")
      .notNull()
      .references(() => polls.id),

    optionId: uuid("option_id")
      .notNull()
      .references(() => pollsOptions.id),

    participantId: uuid("participant_id")
      .notNull()
      .references(() => participants.id),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("votes_poll_participant_unique").on(
      table.pollId,
      table.participantId,
    ),
  ],
);

export const sessions = pgTable("sessions", {
  id: uuid("id").primaryKey().defaultRandom(),

  sessionTokenHash: varchar("session_token_hash", {
    length: 64,
  })
    .notNull()
    .unique(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),

  expiresAt: timestamp("expires_at").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const participants = pgTable(
  "participants",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    pollId: uuid("poll_id")
      .notNull()
      .references(() => polls.id),

    participantId: uuid("participant_id").notNull(),

    name: varchar("name").notNull(),

    joinedAt: timestamp("joined_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("participants_poll_participant_unique").on(
      table.pollId,
      table.participantId,
    ),
  ],
);
