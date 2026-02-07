import { d as defineMiddleware, s as sequence } from './chunks/index_BHj4Qjub.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_C0DQ1Jnn.mjs';
import 'piccolore';
import './chunks/astro/server_dfrDNeDz.mjs';
import 'clsx';

const onRequest$1 = defineMiddleware(async (context, next) => {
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

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
