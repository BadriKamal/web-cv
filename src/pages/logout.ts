import type { APIRoute } from "astro";
import { clearSession, readSessionCookie } from "../lib/session";

export const prerender = false;

export const POST: APIRoute = async ({ cookies, redirect }) => {
  await clearSession(readSessionCookie(cookies), cookies);
  cookies.delete("admin_user", { path: "/" });
  return redirect("/login", 303);
};

export const GET: APIRoute = async ({ cookies, redirect }) => {
  await clearSession(readSessionCookie(cookies), cookies);
  cookies.delete("admin_user", { path: "/" });
  return redirect("/login", 302);
};
