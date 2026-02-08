import { defineMiddleware } from "astro:middleware";
import {
  clearSession,
  getValidSession,
  readSessionCookie,
} from "./lib/session";

export const onRequest = defineMiddleware(async (context, next) => {
  const isDashboardRoute = context.url.pathname.startsWith("/dashboard");
  const isLoginRoute = context.url.pathname.startsWith("/login");
  const sessionToken = readSessionCookie(context.cookies);
  const session = await getValidSession(sessionToken);

  if (isDashboardRoute && !session) {
    await clearSession(sessionToken, context.cookies);
    return context.redirect("/login");
  }

  if (isLoginRoute && session) {
    return context.redirect("/dashboard");
  }

  const response = await next();
  if (isDashboardRoute || isLoginRoute) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
});
