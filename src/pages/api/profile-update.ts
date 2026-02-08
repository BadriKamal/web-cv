import type { APIRoute } from "astro";
import { db, eq, Profile } from "astro:db";
import { invalidateCvDataCache } from "../../lib/cv-data";
import {
  getValidSession,
  readSessionCookieFromHeader,
} from "../../lib/session";

const text = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value.trim() : "";

const isAllowedAvatar = (value: string): boolean => {
  if (!value) {
    return true;
  }

  return (
    value.startsWith("data:image/") ||
    value.startsWith("http://") ||
    value.startsWith("https://")
  );
};

const bad = (message: string): Response =>
  new Response(null, {
    status: 303,
    headers: {
      location: `/dashboard/profile?error=${encodeURIComponent(message)}`,
    },
  });

export const POST: APIRoute = async ({ request }) => {
  const session = await getValidSession(
    readSessionCookieFromHeader(request.headers.get("cookie")),
  );
  if (!session) {
    return new Response(null, {
      status: 303,
      headers: { location: "/login" },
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
    websiteUrl: text(formData.get("websiteUrl")),
  };

  if (
    !payload.name ||
    !payload.headlineId ||
    !payload.headlineEn ||
    !payload.aboutId ||
    !payload.aboutEn
  ) {
    return bad("Field wajib belum lengkap.");
  }

  if (!isAllowedAvatar(payload.avatarUrl)) {
    return bad("Avatar format tidak didukung.");
  }

  if (payload.avatarUrl.length > 2_000_000) {
    return bad("Ukuran avatar terlalu besar.");
  }

  await db.update(Profile).set(payload).where(eq(Profile.id, 1));
  invalidateCvDataCache();

  return new Response(null, {
    status: 303,
    headers: {
      location: "/dashboard/profile?saved=1",
    },
  });
};
