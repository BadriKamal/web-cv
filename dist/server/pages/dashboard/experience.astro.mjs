import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../../chunks/virtual_Di-SRItA.mjs';
import { d as db, a as Experience } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';
export { renderers } from '../../renderers.mjs';

const $$Experience = createComponent(async ($$result, $$props, $$slots) => {
  const experiences = await db.select().from(Experience).orderBy(asc(Experience.sortOrder));
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Experience" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form${addAttribute(actions.cv.experienceAdd, "action")} method="POST" class="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-2"> <div> <label class="label">Role (ID)</label> <input class="input" name="roleId" required> </div> <div> <label class="label">Role (EN)</label> <input class="input" name="roleEn" required> </div> <div> <label class="label">Company</label> <input class="input" name="company" required> </div> <div> <label class="label">Sort Order</label> <input class="input" name="sortOrder" type="number" value="0" required> </div> <div> <label class="label">Start Date (YYYY-MM)</label> <input class="input" name="startDate" placeholder="2024-01" required> </div> <div> <label class="label">End Date (YYYY-MM)</label> <input class="input" name="endDate" placeholder="2025-01"> </div> <div> <label class="label">Is Current</label> <select class="input" name="isCurrent"> <option value="false">No</option> <option value="true">Yes</option> </select> </div> <div class="md:col-span-2"> <label class="label">Description (ID)</label> <textarea class="input min-h-20" name="descriptionId" required></textarea> </div> <div class="md:col-span-2"> <label class="label">Description (EN)</label> <textarea class="input min-h-20" name="descriptionEn" required></textarea> </div> <div class="md:col-span-2"> <button class="btn-primary">Tambah Experience</button> </div> </form> <div class="mt-6 space-y-3"> ${experiences.map((item) => renderTemplate`<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"> <div> <p class="font-semibold text-slate-900">${item.roleId} - ${item.company}</p> <p class="text-xs text-slate-500">${item.startDate} - ${item.isCurrent ? "Now" : item.endDate}</p> </div> <form${addAttribute(actions.cv.experienceDelete, "action")} method="POST"> <input type="hidden" name="id"${addAttribute(item.id, "value")}> <button class="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">Hapus</button> </form> </div>`)} </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/experience.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/experience.astro";
const $$url = "/dashboard/experience";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Experience,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
