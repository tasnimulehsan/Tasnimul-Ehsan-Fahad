import Link from "next/link";
import { logoutAction } from "../../app/admin/actions";

export default function AdminShell({ children, email }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/admin">Fahad / portfolio studio</Link>
        <nav className="admin-nav" aria-label="Admin navigation">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/projects">Projects</Link>
          <Link href="/admin/articles">Articles</Link>
        </nav>
        <div className="admin-sidebar-bottom">
          <span>{email}</span>
          <form action={logoutAction}>
            <button className="admin-logout" type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
