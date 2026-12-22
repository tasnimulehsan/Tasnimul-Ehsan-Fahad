"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requirePortfolioAdmin } from "../../lib/supabase/admin";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  getAuthUser,
  getSupabaseConfig,
  isPortfolioAdmin,
  supabaseDataRequest,
} from "../../lib/supabase/rest";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

function field(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function validateSlug(value) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new Error("Use a URL-friendly slug with lowercase letters, numbers, and hyphens.");
  }
}

function integerField(formData, name, { min, max, fallback = null }) {
  const value = field(formData, name);
  if (!value) return fallback;

  const number = Number(value);
  if (!Number.isInteger(number) || number < min || number > max) {
    throw new Error(`Enter a whole number between ${min} and ${max} for ${name.replaceAll("_", " ")}.`);
  }
  return number;
}

async function requireSession() {
  return requirePortfolioAdmin();
}

export async function loginAction(previousState, formData) {
  const config = getSupabaseConfig();
  if (!config) {
    return { error: "Supabase setup is incomplete. Follow the setup guide in the project README." };
  }

  const email = field(formData, "email");
  const rawPassword = formData.get("password");
  const password = typeof rawPassword === "string" ? rawPassword : "";
  if (!email || !password) return { error: "Enter your admin email and password." };

  const response = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: config.anonKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  const session = await response.json();
  if (!response.ok) {
    return { error: session.msg || session.message || "Sign-in failed. Check your credentials." };
  }

  const user = await getAuthUser(session.access_token);
  if (!user || !(await isPortfolioAdmin(session.access_token, user.id))) {
    return { error: "This account is not authorized to manage the portfolio." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ACCESS_COOKIE, session.access_token, {
    ...cookieOptions,
    maxAge: session.expires_in || 3600,
  });
  cookieStore.set(REFRESH_COOKIE, session.refresh_token, {
    ...cookieOptions,
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
  const config = getSupabaseConfig();

  if (config && accessToken) {
    const response = await fetch(`${config.url}/auth/v1/logout`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error("Could not revoke the Supabase session. Please try signing out again.");
    }
  }

  cookieStore.delete(ACCESS_COOKIE);
  cookieStore.delete(REFRESH_COOKIE);
  redirect("/admin/login");
}

function safeExternalUrl(value) {
  if (!value) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Enter a valid http or https URL.");
  }
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Links and image URLs must use http or https.");
  }
  if (url.username || url.password) {
    throw new Error("Links and image URLs cannot contain embedded credentials.");
  }
  return url.toString();
}

async function saveRecord(table, formData, fields) {
  const { accessToken } = await requireSession();
  const title = field(formData, "title");
  if (!title) throw new Error("A title is required.");
  if (title.length > 140) throw new Error("Titles must be 140 characters or fewer.");

  const slug = slugify(field(formData, "slug") || title);
  validateSlug(slug);

  const status = field(formData, "status");
  if (!["draft", "published"].includes(status)) {
    throw new Error("Choose either draft or published.");
  }

  const record = {
    title,
    slug,
    status,
    ...fields(formData),
    cover_image_url: safeExternalUrl(field(formData, "cover_image_url")),
  };
  const id = field(formData, "id");
  const headers = { Prefer: "return=representation" };

  if (id) {
    await supabaseDataRequest(`${table}?id=eq.${encodeURIComponent(id)}`, {
      accessToken,
      method: "PATCH",
      headers,
      body: JSON.stringify(record),
    });
  } else {
    await supabaseDataRequest(table, {
      accessToken,
      method: "POST",
      headers,
      body: JSON.stringify(record),
    });
  }

  redirect(`/admin/${table}`);
}

export async function saveProjectAction(formData) {
  await saveRecord("projects", formData, (data) => {
    return {
      summary: field(data, "summary"),
      category: field(data, "category"),
      year: integerField(data, "year", { min: 2000, max: 2100 }),
      external_url: safeExternalUrl(field(data, "external_url")),
      featured: field(data, "featured") === "true",
      sort_order: integerField(data, "sort_order", { min: 0, max: 10000, fallback: 0 }),
    };
  });
}

export async function saveArticleAction(formData) {
  await saveRecord("articles", formData, (data) => {
    const body = field(data, "body_markdown");
    if (!body) throw new Error("Article body is required.");
    if (body.length > 50000) throw new Error("Article bodies must be 50,000 characters or fewer.");

    return {
      excerpt: field(data, "excerpt"),
      body_markdown: body,
      tags: field(data, "tags")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      published_at:
        field(data, "status") === "published"
          ? field(data, "published_at") || new Date().toISOString()
          : null,
    };
  });
}

export async function setContentStatusAction(formData) {
  const { accessToken } = await requireSession();
  const table = field(formData, "table");
  const id = field(formData, "id");
  const status = field(formData, "status");

  if (!["projects", "articles"].includes(table) || !id || !["draft", "published"].includes(status)) {
    throw new Error("Invalid publishing request.");
  }

  const payload = {
    status,
    ...(table === "articles"
      ? { published_at: status === "published" ? new Date().toISOString() : null }
      : {}),
  };
  await supabaseDataRequest(`${table}?id=eq.${encodeURIComponent(id)}`, {
    accessToken,
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(payload),
  });
  redirect(`/admin/${table}`);
}
