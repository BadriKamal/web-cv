import { e as createComponent, k as renderComponent, r as renderTemplate } from '../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { $ as $$EditorialCv } from '../chunks/EditorialCv_B45Q97_7.mjs';
import { g as getCvData } from '../chunks/cv-data_RgqFN-2p.mjs';
import { $ as $$Layout } from '../chunks/Layout_BDLcdOjZ.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const cvData = await getCvData();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${cvData.profile?.name ?? "Website CV"} | CV`, "lang": "id" }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "EditorialCv", $$EditorialCv, { "locale": "id", "switchHref": "/en", "switchLabel": "EN", "profile": cvData.profile, "experiences": cvData.experiences, "projects": cvData.projects, "skills": cvData.skills, "educations": cvData.educations, "contacts": cvData.contacts })} ` })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/index.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
