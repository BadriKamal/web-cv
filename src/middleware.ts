import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const isDashboardRoute = context.url.pathname.startsWith("/dashboard");
  const isLoginRoute = context.url.pathname.startsWith("/login");
  const session = context.cookies.get("session");

  if (isDashboardRoute && !session?.value) {
    return context.redirect("/login");
  }

  if (isLoginRoute && session?.value) {
    return context.redirect("/dashboard");
  }

  const response = await next();
  if (isDashboardRoute || isLoginRoute) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
});
