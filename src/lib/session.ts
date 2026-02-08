import { db, eq, Session } from "astro:db";
import crypto from "node:crypto";

const SESSION_COOKIE = "session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

type CookieAccessor = {
  get: (key: string) => { value: string } | undefined;
  set: (key: string, value: string, options: Record<string, unknown>) => void;
  delete: (key: string, options: Record<string, unknown>) => void;
};

export const sessionCookieName = SESSION_COOKIE;

export const createSession = async (
  userId: number,
  cookies: CookieAccessor,
): Promise<string> => {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = Date.now() + SESSION_TTL_MS;

  await db.insert(Session).values({ token, userId, expiresAt });

  cookies.set(SESSION_COOKIE, token, {
    path: "/",
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: "lax",
    maxAge: SESSION_TTL_MS / 1000,
  });

  return token;
};

export const getValidSession = async (
  token: string | undefined,
): Promise<{ token: string; userId: number; expiresAt: number } | null> => {
  if (!token) {
    return null;
  }

  const sessions = await db.select().from(Session).where(eq(Session.token, token));
  const session = sessions[0];

  if (!session || session.expiresAt < Date.now()) {
    if (session) {
      await db.delete(Session).where(eq(Session.token, token));
    }
    return null;
  }

  return session;
};

export const clearSession = async (
  token: string | undefined,
  cookies?: CookieAccessor,
): Promise<void> => {
  if (token) {
    await db.delete(Session).where(eq(Session.token, token));
  }

  cookies?.delete(SESSION_COOKIE, { path: "/" });
};

export const clearUserSessions = async (userId: number): Promise<void> => {
  await db.delete(Session).where(eq(Session.userId, userId));
};

export const readSessionCookie = (
  cookies: CookieAccessor,
): string | undefined => cookies.get(SESSION_COOKIE)?.value;

export const readSessionCookieFromHeader = (
  cookieHeader: string | null | undefined,
): string | undefined => {
  if (!cookieHeader) {
    return undefined;
  }

  const value = cookieHeader
    .split(";")
    .map((chunk) => chunk.trim())
    .find((chunk) => chunk.startsWith(`${SESSION_COOKIE}=`));

  return value?.split("=")[1];
};
