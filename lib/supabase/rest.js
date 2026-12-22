const ACCESS_COOKIE = "portfolio_access_token";
const REFRESH_COOKIE = "portfolio_refresh_token";

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return { url: url.replace(/\/$/, ""), anonKey };
}

async function responseData(response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function apiRequest(path, { accessToken, ...options } = {}) {
  const config = getSupabaseConfig();
  if (!config) throw new Error("Supabase is not configured.");

  const response = await fetch(`${config.url}/${path}`, {
    ...options,
    headers: {
      apikey: config.anonKey,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });
  const data = await responseData(response);

  if (!response.ok) {
    const message =
      typeof data === "object" && data
        ? data.message || data.msg || data.error_description || data.error
        : data;
    const error = new Error(message || `Supabase request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function getAuthUser(accessToken) {
  try {
    return await apiRequest("auth/v1/user", { accessToken });
  } catch (error) {
    if (error.status === 401) return null;
    throw error;
  }
}

export async function refreshAuthSession(refreshToken) {
  try {
    return await apiRequest("auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  } catch (error) {
    if (error.status === 400 || error.status === 401) return null;
    throw error;
  }
}

export async function isPortfolioAdmin(accessToken, userId) {
  const rows = await apiRequest(
    `rest/v1/portfolio_admins?select=user_id&user_id=eq.${encodeURIComponent(userId)}&limit=1`,
    { accessToken },
  );
  return Array.isArray(rows) && rows.some((row) => row.user_id === userId);
}

export async function supabaseDataRequest(path, { accessToken, ...options } = {}) {
  return apiRequest(`rest/v1/${path}`, { accessToken, ...options });
}

export { ACCESS_COOKIE, REFRESH_COOKIE };
