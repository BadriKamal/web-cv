import { ActionError, defineAction } from "astro:actions";
import {
  Contact,
  db,
  Education,
  eq,
  Experience,
  Profile,
  Project,
  Skill,
} from "astro:db";
import { z } from "astro:schema";
import { invalidateCvDataCache } from "../lib/cv-data";
import { getValidSession, readSessionCookie } from "../lib/session";

type AstroCookies = {
  get: (key: string) => { value: string } | undefined;
};

const text = (value: unknown): string => String(value ?? "").trim();
const number = (value: unknown): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};
const bool = (value: unknown): boolean => value === true || value === "true";

const requireText = (value: unknown, label: string): string => {
  const cleaned = text(value);
  if (!cleaned) {
    throw new ActionError({
      code: "BAD_REQUEST",
      message: `${label} wajib diisi.`,
    });
  }
  return cleaned;
};

const ensureSession = async (cookies: AstroCookies): Promise<void> => {
  const session = await getValidSession(readSessionCookie(cookies));
  if (!session) {
    throw new ActionError({
      code: "UNAUTHORIZED",
      message: "Sesi tidak valid. Silakan login ulang.",
    });
  }
};

const runMutation = async (
  cookies: AstroCookies,
  mutation: () => Promise<void>,
) => {
  await ensureSession(cookies);
  await mutation();
  invalidateCvDataCache();
  return { success: true };
};

const validateAvatar = (avatarUrl: string): void => {
  if (!avatarUrl) {
    return;
  }

  const allowed =
    avatarUrl.startsWith("data:image/") ||
    avatarUrl.startsWith("http://") ||
    avatarUrl.startsWith("https://");

  if (!allowed) {
    throw new ActionError({
      code: "BAD_REQUEST",
      message: "Avatar format tidak didukung.",
    });
  }

  if (avatarUrl.length > 2_000_000) {
    throw new ActionError({
      code: "BAD_REQUEST",
      message: "Ukuran avatar terlalu besar.",
    });
  }
};

const parseId = (input: any): number => {
  const id = number(input?.id);
  if (!id) {
    throw new ActionError({
      code: "BAD_REQUEST",
      message: "ID tidak valid.",
    });
  }
  return id;
};

export const cv = {
  profileUpdate: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        const payload = {
          name: requireText(input?.name, "Nama"),
          headlineId: requireText(input?.headlineId, "Headline ID"),
          headlineEn: requireText(input?.headlineEn, "Headline EN"),
          aboutId: requireText(input?.aboutId, "About ID"),
          aboutEn: requireText(input?.aboutEn, "About EN"),
          avatarUrl: text(input?.avatarUrl),
          location: text(input?.location),
          email: text(input?.email),
          phone: text(input?.phone),
          githubUrl: text(input?.githubUrl),
          linkedinUrl: text(input?.linkedinUrl),
          websiteUrl: text(input?.websiteUrl),
        };

        validateAvatar(payload.avatarUrl);

        await db.update(Profile).set(payload).where(eq(Profile.id, 1));
      }),
  }),

  experienceAdd: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.insert(Experience).values({
          roleId: requireText(input?.roleId, "Role ID"),
          roleEn: requireText(input?.roleEn, "Role EN"),
          company: requireText(input?.company, "Company"),
          startDate: requireText(input?.startDate, "Start Date"),
          endDate: text(input?.endDate),
          isCurrent: bool(input?.isCurrent),
          descriptionId: requireText(input?.descriptionId, "Description ID"),
          descriptionEn: requireText(input?.descriptionEn, "Description EN"),
          sortOrder: number(input?.sortOrder),
        });
      }),
  }),

  experienceDelete: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.delete(Experience).where(eq(Experience.id, parseId(input)));
      }),
  }),

  projectAdd: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.insert(Project).values({
          title: requireText(input?.title, "Title"),
          summaryId: requireText(input?.summaryId, "Summary ID"),
          summaryEn: requireText(input?.summaryEn, "Summary EN"),
          stack: text(input?.stack),
          repoUrl: text(input?.repoUrl),
          demoUrl: text(input?.demoUrl),
          featured: bool(input?.featured),
          sortOrder: number(input?.sortOrder),
        });
      }),
  }),

  projectDelete: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.delete(Project).where(eq(Project.id, parseId(input)));
      }),
  }),

  skillAdd: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.insert(Skill).values({
          name: requireText(input?.name, "Skill Name"),
          category: requireText(input?.category, "Category"),
          level: requireText(input?.level, "Level"),
          sortOrder: number(input?.sortOrder),
        });
      }),
  }),

  skillDelete: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.delete(Skill).where(eq(Skill.id, parseId(input)));
      }),
  }),

  educationAdd: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.insert(Education).values({
          school: requireText(input?.school, "School"),
          degreeId: requireText(input?.degreeId, "Degree ID"),
          degreeEn: requireText(input?.degreeEn, "Degree EN"),
          startYear: requireText(input?.startYear, "Start Year"),
          endYear: text(input?.endYear),
          descriptionId: text(input?.descriptionId),
          descriptionEn: text(input?.descriptionEn),
          sortOrder: number(input?.sortOrder),
        });
      }),
  }),

  educationDelete: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.delete(Education).where(eq(Education.id, parseId(input)));
      }),
  }),

  contactAdd: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        const url = requireText(input?.url, "URL");
        const isUrl = /^https?:\/\//i.test(url);
        if (!isUrl) {
          throw new ActionError({
            code: "BAD_REQUEST",
            message: "URL kontak harus diawali http:// atau https://",
          });
        }

        await db.insert(Contact).values({
          platform: requireText(input?.platform, "Platform"),
          label: requireText(input?.label, "Label"),
          url,
          sortOrder: number(input?.sortOrder),
        });
      }),
  }),

  contactDelete: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input, { cookies }) =>
      runMutation(cookies, async () => {
        await db.delete(Contact).where(eq(Contact.id, parseId(input)));
      }),
  }),
};
