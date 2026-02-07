import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = ({ cookies, redirect }) => {
  cookies.delete("session", { path: "/" });
  cookies.delete("admin_user", { path: "/" });
  return redirect("/login", 303);
};

export const GET: APIRoute = ({ redirect }) => {
  return redirect("/login", 302);
};
