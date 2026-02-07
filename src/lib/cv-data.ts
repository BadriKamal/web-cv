import {
  asc,
  Contact,
  db,
  Education,
  Experience,
  Profile,
  Project,
  Skill,
} from "astro:db";

export type CvData = {
  profile: Awaited<ReturnType<typeof getProfile>>;
  experiences: Awaited<ReturnType<typeof getExperiences>>;
  projects: Awaited<ReturnType<typeof getProjects>>;
  skills: Awaited<ReturnType<typeof getSkills>>;
  educations: Awaited<ReturnType<typeof getEducations>>;
  contacts: Awaited<ReturnType<typeof getContacts>>;
};

type CacheEntry = {
  data: CvData;
  expiresAt: number;
};

const CACHE_TTL_MS = 30_000;

let cache: CacheEntry | null = null;

const getProfile = async () => (await db.select().from(Profile).limit(1))[0];
const getExperiences = async () =>
  db.select().from(Experience).orderBy(asc(Experience.sortOrder));
const getProjects = async () =>
  db.select().from(Project).orderBy(asc(Project.sortOrder));
const getSkills = async () =>
  db.select().from(Skill).orderBy(asc(Skill.sortOrder));
const getEducations = async () =>
  db.select().from(Education).orderBy(asc(Education.sortOrder));
const getContacts = async () =>
  db.select().from(Contact).orderBy(asc(Contact.sortOrder));

export const getCvData = async (): Promise<CvData> => {
  const now = Date.now();
  if (cache && cache.expiresAt > now) {
    return cache.data;
  }

  const [profile, experiences, projects, skills, educations, contacts] =
    await Promise.all([
      getProfile(),
      getExperiences(),
      getProjects(),
      getSkills(),
      getEducations(),
      getContacts(),
    ]);

  const data: CvData = {
    profile,
    experiences,
    projects,
    skills,
    educations,
    contacts,
  };

  cache = {
    data,
    expiresAt: now + CACHE_TTL_MS,
  };

  return data;
};

export const invalidateCvDataCache = (): void => {
  cache = null;
};
