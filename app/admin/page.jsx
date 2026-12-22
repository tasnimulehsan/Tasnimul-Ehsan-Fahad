import Link from "next/link";
import AdminShell from "../../components/admin/AdminShell";
import { listContent, requirePortfolioAdmin } from "../../lib/supabase/admin";

export default async function AdminDashboard() {
  const { accessToken, user } = await requirePortfolioAdmin();
  const [projects, articles] = await Promise.all([
    listContent(accessToken, "projects"),
    listContent(accessToken, "articles"),
  ]);
  const publishedCount = [...projects, ...articles].filter((item) => item.status === "published").length;

  return (
    <AdminShell email={user.email}>
      <p className="admin-kicker">Portfolio studio</p>
      <div className="admin-heading-row">
        <div>
          <h1>Welcome back.</h1>
          <p className="admin-description">
            Manage your portfolio content here. Start with demo entries and replace them whenever
            you are ready.
          </p>
        </div>
        <Link className="admin-button" href="/admin/projects/new">Add project</Link>
      </div>

      <div className="admin-cards">
        <section className="admin-card">
          <span className="admin-card-label">Projects</span>
          <strong className="admin-card-value">{projects.length}</strong>
        </section>
        <section className="admin-card">
          <span className="admin-card-label">Articles</span>
          <strong className="admin-card-value">{articles.length}</strong>
        </section>
        <section className="admin-card">
          <span className="admin-card-label">Published items</span>
          <strong className="admin-card-value">{publishedCount}</strong>
        </section>
      </div>

      <div className="admin-page-heading">
        <div>
          <h2>Quick start</h2>
          <p className="admin-description">Create, edit, and publish without changing source code.</p>
        </div>
      </div>
      <div className="admin-cards">
        <section className="admin-card">
          <h2>Projects</h2>
          <p className="admin-description">Add work samples, category, year, links, and cover art.</p>
          <Link className="admin-text-link" href="/admin/projects">Manage projects →</Link>
        </section>
        <section className="admin-card">
          <h2>Articles</h2>
          <p className="admin-description">Write Markdown articles and keep unfinished drafts private.</p>
          <Link className="admin-text-link" href="/admin/articles">Manage articles →</Link>
        </section>
      </div>
    </AdminShell>
  );
}
