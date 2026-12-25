import { randomBytes, createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { sessions, users } from "../db/schema.js";

const hashSessionToken = (token: string) => {
  return createHash("sha256").update(token).digest("hex");
};

const getOrCreateUser = async (authbaseSub: string, name: string) => {
  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.authbaseSub, authbaseSub))
    .limit(1);

  if (existingUser) {
    await db
      .update(users)
      .set({ name })
      .where(eq(users.id, existingUser.id));

    return existingUser.id;
  }

  const [newUser] = await db
    .insert(users)
    .values({ authbaseSub, name })
    .returning({ id: users.id });

  return newUser.id;
};

export const createSession = async (authbaseSub: string,name:string) => {
  const userId = await getOrCreateUser(authbaseSub,name);

  const sessionToken = randomBytes(32).toString("hex");
  const sessionTokenHash = hashSessionToken(sessionToken);

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await db.insert(sessions).values({
    sessionTokenHash,
    userId,
    expiresAt,
  });

  return sessionToken;
};

export const verifySession = async (sessionToken: string) => {
  const sessionTokenHash = hashSessionToken(sessionToken);

  const [session] = await db
    .select()
    .from(sessions)
    .where(eq(sessions.sessionTokenHash, sessionTokenHash))
    .limit(1);

  if (!session) {
    return null;
  }

  if (session.expiresAt <= new Date()) {
    await db.delete(sessions).where(eq(sessions.id, session.id));
    return null;
  }

  return session.userId;
};


export const deleteSession = async (sessionToken: string) => {
  const sessionTokenHash = hashSessionToken(sessionToken);

  await db
    .delete(sessions)
    .where(eq(sessions.sessionTokenHash, sessionTokenHash));
};
