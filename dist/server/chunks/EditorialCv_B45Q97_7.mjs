import { e as createComponent, m as maybeRenderHead, r as renderTemplate, h as createAstro, k as renderComponent, g as addAttribute } from './astro/server_dfrDNeDz.mjs';
import 'piccolore';
import 'clsx';
import { $ as $$ThemeToggle } from './ThemeToggle_C9X0f7nH.mjs';

const $$Astro$1 = createAstro();
const $$SocialIcon = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$SocialIcon;
  const { platform } = Astro2.props;
  const key = platform.toLowerCase();
  const type = key.includes("github") ? "github" : key.includes("linkedin") ? "linkedin" : key.includes("instagram") ? "instagram" : key.includes("facebook") || key === "fb" ? "facebook" : key.includes("twitter") || key === "x" ? "x" : key.includes("whatsapp") ? "whatsapp" : key.includes("telegram") ? "telegram" : key.includes("email") ? "email" : key.includes("phone") ? "phone" : "web";
  return renderTemplate`${maybeRenderHead()}<span class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700"> ${type === "github" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <circle cx="12" cy="12" r="9"></circle> <circle cx="9" cy="10" r="1"></circle> <circle cx="15" cy="10" r="1"></circle> <path d="M8 15c1.2 1 2.4 1.4 4 1.4s2.8-.4 4-1.4"></path> </svg>`} ${type === "linkedin" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8"> <rect x="4" y="4" width="16" height="16" rx="3"></rect> <path d="M8 10v6"></path> <circle cx="8" cy="8" r=".8" fill="currentColor"></circle> <path d="M12 16v-3a1.6 1.6 0 1 1 3.2 0v3"></path> </svg>`} ${type === "instagram" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <rect x="4" y="4" width="16" height="16" rx="4"></rect> <circle cx="12" cy="12" r="3.2"></circle> <circle cx="17" cy="7.4" r=".8" fill="currentColor"></circle> </svg>`} ${type === "facebook" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8"> <rect x="4" y="4" width="16" height="16" rx="3"></rect> <path d="M13.8 20v-6h2.1l.4-2h-2.5v-1.4c0-.8.3-1.3 1.4-1.3h1.1V7.4a7 7 0 0 0-1.8-.2c-2.2 0-3.3 1.3-3.3 3.4V12H9.6v2h1.7v6"></path> </svg>`} ${type === "x" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8"> <path d="M5 5l14 14"></path> <path d="M19 5L5 19"></path> </svg>`} ${type === "whatsapp" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <path d="M12 20a8 8 0 1 0-4.8-1.6L4 20l1.8-3A8 8 0 0 0 12 20Z"></path> <path d="M9 10.5c.5 1.6 1.9 2.8 3.5 3.4"></path> </svg>`} ${type === "telegram" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <path d="m20 4-16 7 5 2 2 5 9-14Z"></path> <path d="M9 13l11-9"></path> </svg>`} ${type === "email" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <rect x="3" y="5" width="18" height="14" rx="2"></rect> <path d="m4 7 8 6 8-6"></path> </svg>`} ${type === "phone" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <path d="M6.7 4h2.8L11 8.6l-1.9 1.8a14 14 0 0 0 4.5 4.5l1.8-2 4.6 1.5v2.8c0 .7-.6 1.3-1.3 1.3C10.6 20.5 3.5 13.4 3.5 5.3 3.5 4.6 4 4 4.7 4Z"></path> </svg>`} ${type === "web" && renderTemplate`<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6"> <circle cx="12" cy="12" r="9"></circle> <path d="M3.4 12h17.2"></path> <path d="M12 3.5a13.6 13.6 0 0 1 0 17"></path> <path d="M12 3.5a13.6 13.6 0 0 0 0 17"></path> </svg>`} </span>`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/components/ui/SocialIcon.astro", void 0);

const $$Astro = createAstro();
const $$EditorialCv = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$EditorialCv;
  const {
    locale,
    switchHref,
    switchLabel,
    profile,
    experiences,
    projects,
    skills,
    educations,
    contacts
  } = Astro2.props;
  const isId = locale === "id";
  const baseText = {
    navStory: "Story",
    navProjects: "Projects",
    navCareer: "Career",
    navSkills: "Skills",
    navEducation: "Education",
    navContact: "Contact",
    storyTitle: "Professional Story",
    storyLabel: "Opening",
    storyBadge: "Open for professional collaboration",
    projectsTitle: "Selected Works",
    projectsLabel: "Portfolio",
    projectsDesc: "Selected projects that highlight execution quality, visual direction, and product impact.",
    careerTitle: "Career Timeline",
    careerLabel: "Experience",
    skillsTitle: "Core Skills",
    skillsLabel: "Toolkit",
    educationTitle: "Education & Credentials",
    educationLabel: "Background",
    contactTitle: "Let us Connect",
    contactLabel: "Contact",
    contactDesc: "Reach out through the channels below for opportunities, collaborations, or freelance projects.",
    current: "Present",
    contactButton: "Contact Me",
    layoutName: "Editorial Resume Timeline"
  };
  const text = isId ? {
    ...baseText,
    storyBadge: "Terbuka untuk kolaborasi profesional",
    projectsDesc: "",
    contactDesc: "Hubungi saya melalui channel berikut untuk peluang kerja, kolaborasi, atau project freelance.",
    current: "Sekarang",
    contactButton: "Hubungi Saya",
    layoutName: "Editorial CV Timeline"
  } : baseText;
  const sortedSkills = [...skills].sort((a, b) => a.category.localeCompare(b.category));
  const groupedSkills = sortedSkills.reduce((acc, item) => {
    const key = item.category;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});
  const defaultAvatar = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20320%20320%22%3E%3Crect%20width%3D%22320%22%20height%3D%22320%22%20rx%3D%2236%22%20fill%3D%22%23CBD5E1%22/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22122%22%20r%3D%2248%22%20fill%3D%22%2364748B%22/%3E%3Cpath%20d%3D%22M70%20272c8-42%2043-72%2090-72s82%2030%2090%2072%22%20fill%3D%22%2364748B%22/%3E%3C/svg%3E";
  const avatarRaw = profile?.avatarUrl?.trim();
  const avatarSrc = avatarRaw && !avatarRaw.toLowerCase().includes("avatar-placeholder") && (avatarRaw.startsWith("data:image/") || avatarRaw.startsWith("http://") || avatarRaw.startsWith("https://")) ? avatarRaw : defaultAvatar;
  return renderTemplate`${maybeRenderHead()}<header class="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md"> <div class="container-main flex flex-wrap items-center gap-3 py-3"> <a href="#top" class="mr-auto text-sm font-bold tracking-wide text-slate-900 sm:text-base">${profile?.name ?? "Website CV"}</a> <a href="#story" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navStory}</a> <a href="#projects" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navProjects}</a> <a href="#career" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navCareer}</a> <a href="#skills" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navSkills}</a> <a href="#education" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navEducation}</a> <a href="#contact" class="text-xs font-semibold text-slate-600 hover:text-slate-900">${text.navContact}</a> ${renderComponent($$result, "ThemeToggle", $$ThemeToggle, {})} <a${addAttribute(switchHref, "href")} class="lang-toggle">${switchLabel}</a> </div> </header> <main id="top" class="container-main pb-12 pt-8"> <div class="timeline-stack"> <section id="story" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">01</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.storyLabel}</p> <div class="mt-3 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]"> <div> <p class="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-teal-700"> <span class="h-2 w-2 rounded-full bg-teal-600"></span> ${text.storyBadge} </p> <h1 class="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl"> ${isId ? profile?.headlineId : profile?.headlineEn} </h1> <p class="mt-4 text-sm leading-relaxed text-slate-600"> ${isId ? profile?.aboutId : profile?.aboutEn} </p> <div class="mt-5 grid gap-3 sm:grid-cols-2"> ${profile?.location && renderTemplate`<div class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"> <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Location</p> <p class="text-sm font-semibold text-slate-800">${profile.location}</p> </div>`} ${profile?.email && renderTemplate`<div class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"> <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Email</p> <p class="text-sm font-semibold text-slate-800 break-all">${profile.email}</p> </div>`} </div> </div> <aside class="rounded-xl border border-slate-200 bg-slate-50 p-4"> <img${addAttribute(avatarSrc, "src")}${addAttribute(profile?.name || "Profile photo", "alt")} loading="lazy" class="h-48 w-full rounded-xl border border-slate-200 object-cover"> <h2 class="mt-4 text-xl font-bold text-slate-900">${profile?.name}</h2> <p class="mt-1 text-sm text-slate-600">${text.layoutName}</p> <a href="#contact" class="btn-primary mt-4 w-full text-sm">${text.contactButton}</a> </aside> </div> </article> </section> <section id="projects" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">02</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.projectsLabel}</p> <div class="mb-4 mt-2 flex flex-wrap items-end justify-between gap-3"> <h2 class="text-2xl font-bold text-slate-900">${text.projectsTitle}</h2> ${text.projectsDesc && renderTemplate`<p class="max-w-xl text-xs text-slate-600">${text.projectsDesc}</p>`} </div> <div class="grid gap-4 lg:grid-cols-2"> ${projects.map((project) => renderTemplate`<article class="rounded-xl border border-slate-200 bg-slate-50 p-4"> <div class="mb-2 flex flex-wrap items-center justify-between gap-2"> <h3 class="text-base font-bold text-slate-900">${project.title}</h3> ${project.featured && renderTemplate`<span class="rounded-full bg-teal-100 px-2 py-1 text-[10px] font-bold text-teal-700">Featured</span>`} </div> <p class="text-sm text-slate-600">${isId ? project.summaryId : project.summaryEn}</p> ${project.stack && renderTemplate`<p class="mt-2 text-xs font-semibold text-slate-500">${project.stack}</p>`} <div class="mt-3 flex flex-wrap gap-2"> ${project.repoUrl && renderTemplate`<a${addAttribute(project.repoUrl, "href")} class="btn-secondary py-2 text-xs" target="_blank" rel="noreferrer">Repo</a>`} ${project.demoUrl && renderTemplate`<a${addAttribute(project.demoUrl, "href")} class="btn-primary py-2 text-xs" target="_blank" rel="noreferrer">Demo</a>`} </div> </article>`)} </div> </article> </section> <section id="career" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">03</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.careerLabel}</p> <h2 class="mb-4 mt-2 text-2xl font-bold text-slate-900">${text.careerTitle}</h2> <div class="space-y-3 border-l-2 border-slate-200 pl-4"> ${experiences.map((item) => renderTemplate`<article class="relative rounded-xl border border-slate-200 bg-slate-50 p-4"> <span class="absolute -left-[1.4rem] top-5 h-3 w-3 rounded-full bg-teal-600"></span> <div class="mb-1 flex flex-wrap items-center justify-between gap-2"> <h3 class="font-bold text-slate-900">${isId ? item.roleId : item.roleEn}</h3> <span class="text-xs font-semibold text-slate-500"> ${item.startDate} - ${item.isCurrent ? text.current : item.endDate} </span> </div> <p class="text-sm font-semibold text-slate-700">${item.company}</p> <p class="mt-2 text-sm leading-relaxed text-slate-600">${isId ? item.descriptionId : item.descriptionEn}</p> </article>`)} </div> </article> </section> <section id="skills" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">04</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.skillsLabel}</p> <h2 class="mb-4 mt-2 text-2xl font-bold text-slate-900">${text.skillsTitle}</h2> <div class="space-y-4"> ${Object.entries(groupedSkills).map(([category, items]) => renderTemplate`<div> <h3 class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">${category}</h3> <div class="flex flex-wrap gap-2"> ${items?.map((skill) => renderTemplate`<span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"> ${skill.name} · ${skill.level} </span>`)} </div> </div>`)} </div> </article> </section> <section id="education" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">05</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.educationLabel}</p> <h2 class="mb-4 mt-2 text-2xl font-bold text-slate-900">${text.educationTitle}</h2> <div class="space-y-3"> ${educations.map((item) => renderTemplate`<article class="rounded-xl border border-slate-200 bg-slate-50 p-3"> <h3 class="font-semibold text-slate-900">${isId ? item.degreeId : item.degreeEn}</h3> <p class="text-sm text-slate-600">${item.school}</p> <p class="text-xs font-semibold text-slate-500">${item.startYear} - ${item.endYear}</p> ${(isId ? item.descriptionId : item.descriptionEn) && renderTemplate`<p class="mt-1 text-xs text-slate-600">${isId ? item.descriptionId : item.descriptionEn}</p>`} </article>`)} </div> </article> </section> <section id="contact" class="timeline-step"> <div class="timeline-meta"> <span class="timeline-dot"></span> <span class="timeline-index">06</span> </div> <article class="surface"> <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">${text.contactLabel}</p> <h2 class="mt-2 text-2xl font-bold text-slate-900">${text.contactTitle}</h2> <p class="mt-2 text-sm text-slate-600">${text.contactDesc}</p> <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"> ${contacts.map((item) => renderTemplate`<a${addAttribute(item.url, "href")} target="_blank" rel="noreferrer" class="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-teal-300 hover:bg-teal-50/60"> <div class="mb-2"> ${renderComponent($$result, "SocialIcon", $$SocialIcon, { "platform": item.platform })} </div> <p class="text-sm font-bold text-slate-900">${item.platform}</p> <p class="mt-1 text-xs text-slate-600">${item.label}</p> </a>`)} </div> </article> </section> </div> </main>`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/components/sections/EditorialCv.astro", void 0);

export { $$EditorialCv as $ };
