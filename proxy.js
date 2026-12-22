import { NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  getAuthUser,
  getSupabaseConfig,
  isPortfolioAdmin,
  refreshAuthSession,
} from "./lib/supabase/rest";

function loginRedirect(request, reason) {
  const suffix = reason ? `?error=${reason}` : "";
  const response = NextResponse.redirect(new URL(`/admin/login${suffix}`, request.url));
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  return response;
}

export async function proxy(request) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();
  if (!getSupabaseConfig()) return loginRedirect(request, "setup");

  let accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  let user = accessToken ? await getAuthUser(accessToken) : null;
  let refreshedSession = null;

  if (!user && refreshToken) {
    refreshedSession = await refreshAuthSession(refreshToken);
    accessToken = refreshedSession?.access_token;
    user = accessToken ? await getAuthUser(accessToken) : null;
  }

  if (!user || !accessToken) return loginRedirect(request, "session");
  if (!(await isPortfolioAdmin(accessToken, user.id))) {
    return loginRedirect(request, "unauthorized");
  }

  if (refreshedSession) {
    request.cookies.set(ACCESS_COOKIE, refreshedSession.access_token);
    request.cookies.set(REFRESH_COOKIE, refreshedSession.refresh_token);
  }

  const response = NextResponse.next({ request });
  if (refreshedSession) {
    const secure = process.env.NODE_ENV === "production";
    response.cookies.set(ACCESS_COOKIE, refreshedSession.access_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: refreshedSession.expires_in || 3600,
    });
    response.cookies.set(REFRESH_COOKIE, refreshedSession.refresh_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
