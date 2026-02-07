import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../../chunks/virtual_Di-SRItA.mjs';
import { d as db, E as Education } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';
export { renderers } from '../../renderers.mjs';

const $$Education = createComponent(async ($$result, $$props, $$slots) => {
  const educations = await db.select().from(Education).orderBy(asc(Education.sortOrder));
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Education" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form${addAttribute(actions.cv.educationAdd, "action")} method="POST" class="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-2"> <div> <label class="label">School</label> <input class="input" name="school" required> </div> <div> <label class="label">Sort Order</label> <input class="input" name="sortOrder" type="number" value="0" required> </div> <div> <label class="label">Degree (ID)</label> <input class="input" name="degreeId" required> </div> <div> <label class="label">Degree (EN)</label> <input class="input" name="degreeEn" required> </div> <div> <label class="label">Start Year</label> <input class="input" name="startYear" placeholder="2018" required> </div> <div> <label class="label">End Year</label> <input class="input" name="endYear" placeholder="2022"> </div> <div class="md:col-span-2"> <label class="label">Description (ID)</label> <textarea class="input min-h-20" name="descriptionId"></textarea> </div> <div class="md:col-span-2"> <label class="label">Description (EN)</label> <textarea class="input min-h-20" name="descriptionEn"></textarea> </div> <div class="md:col-span-2"> <button class="btn-primary">Tambah Education</button> </div> </form> <div class="mt-6 space-y-3"> ${educations.map((item) => renderTemplate`<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"> <div> <p class="font-semibold text-slate-900">${item.degreeId}</p> <p class="text-xs text-slate-500">${item.school} (${item.startYear} - ${item.endYear})</p> </div> <form${addAttribute(actions.cv.educationDelete, "action")} method="POST"> <input type="hidden" name="id"${addAttribute(item.id, "value")}> <button class="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">Hapus</button> </form> </div>`)} </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/education.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/education.astro";
const $$url = "/dashboard/education";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Education,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
