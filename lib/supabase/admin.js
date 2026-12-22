import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ACCESS_COOKIE,
  getAuthUser,
  getSupabaseConfig,
  isPortfolioAdmin,
  supabaseDataRequest,
} from "./rest";

export async function requirePortfolioAdmin() {
  if (!getSupabaseConfig()) redirect("/admin/login?setup=1");

  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!accessToken) redirect("/admin/login");

  const user = await getAuthUser(accessToken);
  if (!user || !(await isPortfolioAdmin(accessToken, user.id))) {
    redirect("/admin/login?error=unauthorized");
  }

  return { accessToken, user };
}

export async function listContent(accessToken, table) {
  return supabaseDataRequest(
    `${table}?select=*&order=updated_at.desc`,
    { accessToken },
  );
}

export async function getContent(accessToken, table, id) {
  const rows = await supabaseDataRequest(
    `${table}?select=*&id=eq.${encodeURIComponent(id)}&limit=1`,
    { accessToken },
  );
  return rows[0] || null;
}
