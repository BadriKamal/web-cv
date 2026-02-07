import { normalizeDatabaseUrl, asDrizzleTable } from '@astrojs/db/runtime';
import { createClient } from '@astrojs/db/db-client/libsql-local.js';
import { eq } from '@astrojs/db/dist/runtime/virtual.js';
import { i as invalidateCvDataCache } from '../../chunks/cv-data_RgqFN-2p.mjs';
export { renderers } from '../../renderers.mjs';

const dbUrl = normalizeDatabaseUrl("file:./.astro/content.db", "file:///C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot%20App/testing/websitecv/.astro/content.db");
const db = createClient({ url: dbUrl });

asDrizzleTable("User", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"User","primaryKey":true}},"username":{"type":"text","schema":{"unique":true,"deprecated":false,"name":"username","collection":"User","primaryKey":false,"optional":false}},"password":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"password","collection":"User","primaryKey":false,"optional":false}}},"deprecated":false,"indexes":{}}, false);
const Profile = asDrizzleTable("Profile", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Profile","primaryKey":true}},"name":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"name","collection":"Profile","primaryKey":false,"optional":false}},"headlineId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"headlineId","collection":"Profile","primaryKey":false,"optional":false}},"headlineEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"headlineEn","collection":"Profile","primaryKey":false,"optional":false}},"aboutId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"aboutId","collection":"Profile","primaryKey":false,"optional":false}},"aboutEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"aboutEn","collection":"Profile","primaryKey":false,"optional":false}},"avatarUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"avatarUrl","collection":"Profile","primaryKey":false,"optional":true}},"location":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"location","collection":"Profile","primaryKey":false,"optional":true}},"email":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"email","collection":"Profile","primaryKey":false,"optional":true}},"phone":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"phone","collection":"Profile","primaryKey":false,"optional":true}},"githubUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"githubUrl","collection":"Profile","primaryKey":false,"optional":true}},"linkedinUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"linkedinUrl","collection":"Profile","primaryKey":false,"optional":true}},"websiteUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"websiteUrl","collection":"Profile","primaryKey":false,"optional":true}}},"deprecated":false,"indexes":{}}, false);
asDrizzleTable("Experience", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Experience","primaryKey":true}},"roleId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"roleId","collection":"Experience","primaryKey":false,"optional":false}},"roleEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"roleEn","collection":"Experience","primaryKey":false,"optional":false}},"company":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"company","collection":"Experience","primaryKey":false,"optional":false}},"startDate":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"startDate","collection":"Experience","primaryKey":false,"optional":false}},"endDate":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"endDate","collection":"Experience","primaryKey":false,"optional":true}},"isCurrent":{"type":"boolean","schema":{"optional":false,"unique":false,"deprecated":false,"name":"isCurrent","collection":"Experience","default":false}},"descriptionId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"descriptionId","collection":"Experience","primaryKey":false,"optional":false}},"descriptionEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"descriptionEn","collection":"Experience","primaryKey":false,"optional":false}},"sortOrder":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"sortOrder","collection":"Experience","primaryKey":false,"optional":false,"default":0}}},"deprecated":false,"indexes":{}}, false);
asDrizzleTable("Project", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Project","primaryKey":true}},"title":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"title","collection":"Project","primaryKey":false,"optional":false}},"summaryId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"summaryId","collection":"Project","primaryKey":false,"optional":false}},"summaryEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"summaryEn","collection":"Project","primaryKey":false,"optional":false}},"stack":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"stack","collection":"Project","primaryKey":false,"optional":true}},"repoUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"repoUrl","collection":"Project","primaryKey":false,"optional":true}},"demoUrl":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"demoUrl","collection":"Project","primaryKey":false,"optional":true}},"featured":{"type":"boolean","schema":{"optional":false,"unique":false,"deprecated":false,"name":"featured","collection":"Project","default":false}},"sortOrder":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"sortOrder","collection":"Project","primaryKey":false,"optional":false,"default":0}}},"deprecated":false,"indexes":{}}, false);
asDrizzleTable("Skill", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Skill","primaryKey":true}},"name":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"name","collection":"Skill","primaryKey":false,"optional":false}},"category":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"category","collection":"Skill","primaryKey":false,"optional":false}},"level":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"level","collection":"Skill","primaryKey":false,"optional":false}},"sortOrder":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"sortOrder","collection":"Skill","primaryKey":false,"optional":false,"default":0}}},"deprecated":false,"indexes":{}}, false);
asDrizzleTable("Education", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Education","primaryKey":true}},"school":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"school","collection":"Education","primaryKey":false,"optional":false}},"degreeId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"degreeId","collection":"Education","primaryKey":false,"optional":false}},"degreeEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"degreeEn","collection":"Education","primaryKey":false,"optional":false}},"startYear":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"startYear","collection":"Education","primaryKey":false,"optional":false}},"endYear":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"endYear","collection":"Education","primaryKey":false,"optional":true}},"descriptionId":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"descriptionId","collection":"Education","primaryKey":false,"optional":true}},"descriptionEn":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"descriptionEn","collection":"Education","primaryKey":false,"optional":true}},"sortOrder":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"sortOrder","collection":"Education","primaryKey":false,"optional":false,"default":0}}},"deprecated":false,"indexes":{}}, false);
asDrizzleTable("Contact", {"columns":{"id":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"id","collection":"Contact","primaryKey":true}},"platform":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"platform","collection":"Contact","primaryKey":false,"optional":false}},"label":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"label","collection":"Contact","primaryKey":false,"optional":false}},"url":{"type":"text","schema":{"unique":false,"deprecated":false,"name":"url","collection":"Contact","primaryKey":false,"optional":false}},"sortOrder":{"type":"number","schema":{"unique":false,"deprecated":false,"name":"sortOrder","collection":"Contact","primaryKey":false,"optional":false,"default":0}}},"deprecated":false,"indexes":{}}, false);

const text = (value) => typeof value === "string" ? value.trim() : "";
const hasSession = (cookie) => {
  if (!cookie) {
    return false;
  }
  return cookie.split(";").some((chunk) => chunk.trim().startsWith("session="));
};
const isAllowedAvatar = (value) => {
  if (!value) {
    return true;
  }
  return value.startsWith("data:image/") || value.startsWith("http://") || value.startsWith("https://");
};
const bad = (message) => new Response(null, {
  status: 303,
  headers: {
    location: `/dashboard/profile?error=${encodeURIComponent(message)}`
  }
});
const POST = async ({ request }) => {
  if (!hasSession(request.headers.get("cookie"))) {
    return new Response(null, {
      status: 303,
      headers: { location: "/login" }
    });
  }
  const formData = await request.formData();
  const payload = {
    name: text(formData.get("name")),
    headlineId: text(formData.get("headlineId")),
    headlineEn: text(formData.get("headlineEn")),
    aboutId: text(formData.get("aboutId")),
    aboutEn: text(formData.get("aboutEn")),
    avatarUrl: text(formData.get("avatarUrl")),
    location: text(formData.get("location")),
    email: text(formData.get("email")),
    phone: text(formData.get("phone")),
    githubUrl: text(formData.get("githubUrl")),
    linkedinUrl: text(formData.get("linkedinUrl")),
    websiteUrl: text(formData.get("websiteUrl"))
  };
  if (!payload.name || !payload.headlineId || !payload.headlineEn || !payload.aboutId || !payload.aboutEn) {
    return bad("Field wajib belum lengkap.");
  }
  if (!isAllowedAvatar(payload.avatarUrl)) {
    return bad("Avatar format tidak didukung.");
  }
  if (payload.avatarUrl.length > 2e6) {
    return bad("Ukuran avatar terlalu besar.");
  }
  await db.update(Profile).set(payload).where(eq(Profile.id, 1));
  invalidateCvDataCache();
  return new Response(null, {
    status: 303,
    headers: {
      location: "/dashboard/profile?saved=1"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
