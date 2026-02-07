import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../../chunks/virtual_Di-SRItA.mjs';
import { d as db, P as Project } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Projects = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Projects;
  const projects = await db.select().from(Project).orderBy(asc(Project.sortOrder));
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Projects" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form${addAttribute(actions.cv.projectAdd, "action")} method="POST" class="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-2"> <div> <label class="label">Title</label> <input class="input" name="title" required> </div> <div> <label class="label">Sort Order</label> <input class="input" name="sortOrder" type="number" value="0" required> </div> <div class="md:col-span-2"> <label class="label">Summary (ID)</label> <textarea class="input min-h-20" name="summaryId" required></textarea> </div> <div class="md:col-span-2"> <label class="label">Summary (EN)</label> <textarea class="input min-h-20" name="summaryEn" required></textarea> </div> <div> <label class="label">Stack</label> <input class="input" name="stack" placeholder="Astro, TypeScript"> </div> <div> <label class="label">Featured</label> <select class="input" name="featured"> <option value="false">No</option> <option value="true">Yes</option> </select> </div> <div> <label class="label">Repo URL</label> <input class="input" name="repoUrl"> </div> <div> <label class="label">Demo URL</label> <input class="input" name="demoUrl"> </div> <div class="md:col-span-2"> <button class="btn-primary">Tambah Project</button> </div> </form> <div class="mt-6 space-y-3"> ${projects.map((item) => renderTemplate`<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"> <div> <p class="font-semibold text-slate-900">${item.title}</p> <p class="text-xs text-slate-500">${item.stack}</p> </div> <form${addAttribute(actions.cv.projectDelete, "action")} method="POST"> <input type="hidden" name="id"${addAttribute(item.id, "value")}> <button class="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">Hapus</button> </form> </div>`)} </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/projects.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/projects.astro";
const $$url = "/dashboard/projects";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Projects,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
