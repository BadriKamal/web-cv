import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { d as db, b as Profile, a as Experience, P as Project, S as Skill, E as Education, C as Contact } from '../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../chunks/DashboardLayout_C49nUhzx.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const profile = (await db.select().from(Profile).limit(1))[0];
  const experiences = await db.select().from(Experience);
  const projects = await db.select().from(Project);
  const skills = await db.select().from(Skill);
  const educations = await db.select().from(Education);
  const contacts = await db.select().from(Contact);
  const sections = [
    {
      section: "Profile",
      status: profile ? "Ready" : "Missing",
      total: profile ? 1 : 0,
      route: "/dashboard/profile"
    },
    {
      section: "Experience",
      status: experiences.length > 0 ? "Ready" : "Missing",
      total: experiences.length,
      route: "/dashboard/experience"
    },
    {
      section: "Projects",
      status: projects.length > 0 ? "Ready" : "Missing",
      total: projects.length,
      route: "/dashboard/projects"
    },
    {
      section: "Skills",
      status: skills.length > 0 ? "Ready" : "Missing",
      total: skills.length,
      route: "/dashboard/skills"
    },
    {
      section: "Education",
      status: educations.length > 0 ? "Ready" : "Missing",
      total: educations.length,
      route: "/dashboard/education"
    },
    {
      section: "Contact",
      status: contacts.length > 0 ? "Ready" : "Missing",
      total: contacts.length,
      route: "/dashboard/contact"
    }
  ];
  const readyCount = sections.filter((item) => item.status === "Ready").length;
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Overview" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"> <article class="rounded-lg border border-slate-200 bg-slate-50 p-4"> <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Profile</p> <p class="mt-1 text-lg font-bold text-slate-900">${profile?.name ?? "Not set"}</p> </article> <article class="rounded-lg border border-slate-200 bg-slate-50 p-4"> <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Section Ready</p> <p class="mt-1 text-lg font-bold text-slate-900">${readyCount}/6</p> </article> <article class="rounded-lg border border-slate-200 bg-slate-50 p-4"> <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Total Content</p> <p class="mt-1 text-lg font-bold text-slate-900"> ${experiences.length + projects.length + skills.length + educations.length + contacts.length} </p> </article> <article class="rounded-lg border border-slate-200 bg-slate-50 p-4"> <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Public View</p> <a href="/" class="mt-2 inline-flex rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">Open CV</a> </article> </section> <section class="mt-5 overflow-hidden rounded-lg border border-slate-200"> <div class="border-b border-slate-200 bg-slate-50 px-4 py-3"> <h3 class="text-sm font-bold text-slate-900">Content Readiness Board</h3> <p class="text-xs text-slate-500">Checklist untuk memastikan semua section publik sudah terisi.</p> </div> <div class="overflow-x-auto"> <table class="min-w-full text-sm"> <thead class="bg-white"> <tr class="text-left text-xs uppercase tracking-[0.12em] text-slate-500"> <th class="px-4 py-3">Section</th> <th class="px-4 py-3">Status</th> <th class="px-4 py-3">Items</th> <th class="px-4 py-3">Action</th> </tr> </thead> <tbody class="divide-y divide-slate-200 bg-white"> ${sections.map((item) => renderTemplate`<tr> <td class="px-4 py-3 font-semibold text-slate-900">${item.section}</td> <td class="px-4 py-3"> <span${addAttribute(`inline-flex rounded-full px-2 py-1 text-xs font-bold ${item.status === "Ready" ? "bg-teal-100 text-teal-700" : "bg-amber-100 text-amber-700"}`, "class")}> ${item.status} </span> </td> <td class="px-4 py-3 text-slate-700">${item.total}</td> <td class="px-4 py-3"> <a${addAttribute(item.route, "href")} class="inline-flex rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
Manage
</a> </td> </tr>`)} </tbody> </table> </div> </section> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/index.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/index.astro";
const $$url = "/dashboard";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
