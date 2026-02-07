import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute, l as renderSlot } from './astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { $ as $$ThemeToggle } from './ThemeToggle_C9X0f7nH.mjs';
import { $ as $$Layout } from './Layout_BDLcdOjZ.mjs';

const $$Astro = createAstro();
const $$DashboardLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$DashboardLayout;
  const { title } = Astro2.props;
  const pathname = Astro2.url.pathname;
  const navItems = [
    { name: "Overview", href: "/dashboard" },
    { name: "Profile", href: "/dashboard/profile" },
    { name: "Experience", href: "/dashboard/experience" },
    { name: "Projects", href: "/dashboard/projects" },
    { name: "Skills", href: "/dashboard/skills" },
    { name: "Education", href: "/dashboard/education" },
    { name: "Contact", href: "/dashboard/contact" }
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${title} | WebsiteCV Admin`, "lang": "en" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="min-h-screen bg-slate-100"> <div class="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[252px_1fr]"> <aside class="border-r border-slate-800 bg-slate-950 px-4 py-5 text-slate-200 lg:min-h-screen"> <div class="mb-6 rounded-xl border border-slate-800 bg-slate-900 px-4 py-4"> <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">WebsiteCV</p> <h1 class="mt-2 text-lg font-bold text-white">Admin Console</h1> <p class="mt-1 text-xs text-slate-400">Content Management</p> </div> <nav class="space-y-1.5"> ${navItems.map((item) => {
    const isActive = pathname === item.href;
    return renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(`block rounded-lg px-3 py-2.5 text-sm font-semibold transition ${isActive ? "bg-teal-600 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"}`, "class")}> ${item.name} </a>`;
  })} </nav> <div class="mt-6 border-t border-slate-800 pt-4"> <a href="/" class="mb-2 block rounded-lg px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-white">
View Public CV (ID)
</a> <a href="/en" class="mb-3 block rounded-lg px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-white">
View Public CV (EN)
</a> <div class="mb-3 flex items-center gap-2"> ${renderComponent($$result2, "ThemeToggle", $$ThemeToggle, {})} <span class="text-xs font-semibold text-slate-400">Theme</span> </div> <form action="/logout" method="POST"> <button class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-red-300 hover:bg-red-950/40 hover:text-red-200">
Logout
</button> </form> </div> </aside> <main class="p-4 lg:p-8"> <div class="mb-5 rounded-xl border border-slate-200 bg-white px-4 py-3"> <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Dashboard</p> <h2 class="mt-1 text-2xl font-bold text-slate-900">${title}</h2> <p class="text-sm text-slate-500">Manage all public CV content from this workspace.</p> </div> <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"> ${renderSlot($$result2, $$slots["default"])} </div> </main> </div> </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/layouts/DashboardLayout.astro", void 0);

export { $$DashboardLayout as $ };
