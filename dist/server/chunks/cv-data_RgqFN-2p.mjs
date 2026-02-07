import { d as db, b as Profile, a as Experience, P as Project, S as Skill, E as Education, C as Contact } from './_astro_db_seed_CpxtW3Lg.mjs';
import { asc } from '@astrojs/db/dist/runtime/virtual.js';

const CACHE_TTL_MS = 3e4;
let cache = null;
const getProfile = async () => (await db.select().from(Profile).limit(1))[0];
const getExperiences = async () => db.select().from(Experience).orderBy(asc(Experience.sortOrder));
const getProjects = async () => db.select().from(Project).orderBy(asc(Project.sortOrder));
const getSkills = async () => db.select().from(Skill).orderBy(asc(Skill.sortOrder));
const getEducations = async () => db.select().from(Education).orderBy(asc(Education.sortOrder));
const getContacts = async () => db.select().from(Contact).orderBy(asc(Contact.sortOrder));
const getCvData = async () => {
  const now = Date.now();
  if (cache && cache.expiresAt > now) {
    return cache.data;
  }
  const [profile, experiences, projects, skills, educations, contacts] = await Promise.all([
    getProfile(),
    getExperiences(),
    getProjects(),
    getSkills(),
    getEducations(),
    getContacts()
  ]);
  const data = {
    profile,
    experiences,
    projects,
    skills,
    educations,
    contacts
  };
  cache = {
    data,
    expiresAt: now + CACHE_TTL_MS
  };
  return data;
};
const invalidateCvDataCache = () => {
  cache = null;
};

export { getCvData as g, invalidateCvDataCache as i };
