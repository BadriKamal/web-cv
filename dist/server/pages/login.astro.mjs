import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../chunks/virtual_Di-SRItA.mjs';
import { $ as $$Layout } from '../chunks/Layout_BDLcdOjZ.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Login = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Login;
  const result = Astro2.getActionResult(actions.auth.login);
  if (result?.data?.success) {
    return Astro2.redirect("/dashboard");
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Admin Login | WebsiteCV", "lang": "en" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="container-main flex min-h-screen items-center justify-center py-10"> <div class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"> <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Dashboard Login</p> <h1 class="mt-2 text-3xl font-bold text-slate-900">Welcome Back</h1> <p class="mt-2 text-sm text-slate-600">Gunakan akun admin untuk mengelola semua konten CV.</p> <form method="POST"${addAttribute(actions.auth.login, "action")} class="mt-6 space-y-4"> <div> <label for="username" class="label">Username</label> <input id="username" name="username" type="text" required class="input"> </div> <div> <label for="password" class="label">Password</label> <input id="password" name="password" type="password" required class="input"> </div> ${result?.data && !result.data.success && renderTemplate`<p class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">${result.data.message}</p>`} <button class="btn-primary w-full">Login Dashboard</button> </form> <div class="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800"> <p class="font-semibold">Kredensial sementara:</p> <p>Username: <code>admincv</code></p> <p>Password: <code>tempCV2026!</code></p> </div> </div> </main> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/login.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/login.astro";
const $$url = "/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
