import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../../chunks/virtual_Di-SRItA.mjs';
import { d as db, S as Skill } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';
export { renderers } from '../../renderers.mjs';

const $$Skills = createComponent(async ($$result, $$props, $$slots) => {
  const skills = await db.select().from(Skill).orderBy(asc(Skill.sortOrder));
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Skills" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form${addAttribute(actions.cv.skillAdd, "action")} method="POST" class="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-2"> <div> <label class="label">Skill Name</label> <input class="input" name="name" required> </div> <div> <label class="label">Category</label> <input class="input" name="category" placeholder="Frontend" required> </div> <div> <label class="label">Level</label> <input class="input" name="level" placeholder="Advanced" required> </div> <div> <label class="label">Sort Order</label> <input class="input" name="sortOrder" type="number" value="0" required> </div> <div class="md:col-span-2"> <button class="btn-primary">Tambah Skill</button> </div> </form> <div class="mt-6 grid gap-3 md:grid-cols-2"> ${skills.map((item) => renderTemplate`<div class="flex items-center justify-between rounded-xl border border-slate-200 p-4"> <div> <p class="font-semibold text-slate-900">${item.name}</p> <p class="text-xs text-slate-500">${item.category} - ${item.level}</p> </div> <form${addAttribute(actions.cv.skillDelete, "action")} method="POST"> <input type="hidden" name="id"${addAttribute(item.id, "value")}> <button class="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">Hapus</button> </form> </div>`)} </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/skills.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/skills.astro";
const $$url = "/dashboard/skills";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Skills,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
