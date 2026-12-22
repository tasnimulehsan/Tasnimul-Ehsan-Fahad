import Link from "next/link";
import AdminShell from "../../../../components/admin/AdminShell";
import ContentForm from "../../../../components/admin/ContentForm";
import { saveArticleAction } from "../../actions";
import { requirePortfolioAdmin } from "../../../../lib/supabase/admin";

export default async function NewArticlePage() {
  const { user } = await requirePortfolioAdmin();

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Articles / New</p>
          <h1>Write an article</h1>
        </div>
        <Link className="admin-button-secondary" href="/admin/articles">Cancel</Link>
      </div>
      <ContentForm action={saveArticleAction} contentType="article" />
    </AdminShell>
  );
}
