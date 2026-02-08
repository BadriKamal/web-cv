import { defineAction } from "astro:actions";
import { db, eq, User } from "astro:db";
import { z } from "astro:schema";
import bcrypt from "bcryptjs";
import {
  clearSession,
  clearUserSessions,
  createSession,
  readSessionCookie,
} from "../lib/session";

export const auth = {
  login: defineAction({
    accept: "form",
    input: z.object({
      username: z.string().min(1),
      password: z.string().min(1),
    }),
    handler: async ({ username, password }, { cookies }) => {
      const users = await db
        .select()
        .from(User)
        .where(eq(User.username, username));
      const user = users[0];

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return {
          success: false,
          message: "Username atau password tidak valid.",
        };
      }

      await clearUserSessions(user.id);
      await createSession(user.id, cookies);

      cookies.set("admin_user", user.username, {
        path: "/",
        httpOnly: true,
        secure: import.meta.env.PROD,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });

      return { success: true };
    },
  }),
  logout: defineAction({
    accept: "form",
    handler: async (_, { cookies }) => {
      await clearSession(readSessionCookie(cookies), cookies);
      cookies.delete("admin_user", { path: "/" });
      return { success: true };
    },
  }),
};
