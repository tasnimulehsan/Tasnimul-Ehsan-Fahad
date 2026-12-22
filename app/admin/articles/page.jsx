import Link from "next/link";
import AdminShell from "../../../components/admin/AdminShell";
import { setContentStatusAction } from "../actions";
import { listContent, requirePortfolioAdmin } from "../../../lib/supabase/admin";

export default async function ArticlesAdminPage() {
  const { accessToken, user } = await requirePortfolioAdmin();
  const articles = await listContent(accessToken, "articles");

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Content</p>
          <h1>Articles</h1>
        </div>
        <Link className="admin-button" href="/admin/articles/new">Write an article</Link>
      </div>

      <div className="admin-panel">
        {articles.length === 0 ? (
          <p className="admin-empty">No articles yet. Create a draft to start writing.</p>
        ) : (
          <table className="admin-list">
            <thead>
              <tr><th>Title</th><th>Tags</th><th>Updated</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id}>
                  <td>{article.title}</td>
                  <td>{(article.tags || []).join(", ") || "—"}</td>
                  <td>{new Date(article.updated_at).toLocaleDateString()}</td>
                  <td><span className={`admin-badge ${article.status === "published" ? "admin-badge-published" : ""}`}>{article.status}</span></td>
                  <td>
                    <Link href={`/admin/articles/${article.id}`}>Edit</Link>
                    <form action={setContentStatusAction} style={{ display: "inline", marginLeft: 12 }}>
                      <input type="hidden" name="table" value="articles" />
                      <input type="hidden" name="id" value={article.id} />
                      <input type="hidden" name="status" value={article.status === "published" ? "draft" : "published"} />
                      <button className="admin-logout" type="submit">
                        {article.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
