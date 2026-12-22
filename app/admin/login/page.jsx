import Link from "next/link";
import LoginForm from "../LoginForm";
import { getSupabaseConfig } from "../../../lib/supabase/rest";

const loginErrors = {
  setup: "Supabase is not configured. Add the environment variables and complete the database setup first.",
  session: "Your session expired. Please sign in again.",
  unauthorized: "This account is not authorized to manage this portfolio.",
};

export default async function AdminLoginPage({ searchParams }) {
  const query = await searchParams;
  const configured = Boolean(getSupabaseConfig());

  return (
    <main className="admin-login">
      <section className="admin-login-card">
        <p className="admin-kicker">Private workspace</p>
        <h1>Portfolio admin</h1>
        <p className="admin-description">
          Sign in to manage project and article drafts.
        </p>
        {!configured ? (
          <div className="admin-notice">
            Add the Supabase environment variables, run the database setup, and register your admin
            account. See the “Portfolio admin setup” section in the README.
          </div>
        ) : (
          <LoginForm error={loginErrors[query?.error] || ""} />
        )}
        <p className="admin-muted" style={{ marginTop: 22 }}>
          <Link className="admin-text-link" href="/">Return to portfolio</Link>
        </p>
      </section>
    </main>
  );
}
