import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { a as actions } from '../../chunks/virtual_Di-SRItA.mjs';
import { d as db, C as Contact } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';
export { renderers } from '../../renderers.mjs';

const $$Contact = createComponent(async ($$result, $$props, $$slots) => {
  const contacts = await db.select().from(Contact).orderBy(asc(Contact.sortOrder));
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Contact" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form${addAttribute(actions.cv.contactAdd, "action")} method="POST" class="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-2"> <div> <label class="label">Platform</label> <input class="input" name="platform" placeholder="GitHub" required> </div> <div> <label class="label">Label</label> <input class="input" name="label" placeholder="@username" required> </div> <div> <label class="label">URL</label> <input class="input" name="url" placeholder="https://..." required> </div> <div> <label class="label">Sort Order</label> <input class="input" name="sortOrder" type="number" value="0" required> </div> <div class="md:col-span-2"> <button class="btn-primary">Tambah Contact</button> </div> </form> <div class="mt-6 space-y-3"> ${contacts.map((item) => renderTemplate`<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"> <div> <p class="font-semibold text-slate-900">${item.platform}</p> <a${addAttribute(item.url, "href")} class="text-xs text-slate-500" target="_blank" rel="noreferrer">${item.label}</a> </div> <form${addAttribute(actions.cv.contactDelete, "action")} method="POST"> <input type="hidden" name="id"${addAttribute(item.id, "value")}> <button class="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">Hapus</button> </form> </div>`)} </div> ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/contact.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/contact.astro";
const $$url = "/dashboard/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
