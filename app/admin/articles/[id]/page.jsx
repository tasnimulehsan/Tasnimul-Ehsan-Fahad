import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "../../../../components/admin/AdminShell";
import ContentForm from "../../../../components/admin/ContentForm";
import { saveArticleAction } from "../../actions";
import { getContent, requirePortfolioAdmin } from "../../../../lib/supabase/admin";

export default async function EditArticlePage({ params }) {
  const { id } = await params;
  const { accessToken, user } = await requirePortfolioAdmin();
  const article = await getContent(accessToken, "articles", id);
  if (!article) notFound();

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Articles / Edit</p>
          <h1>Edit article</h1>
        </div>
        <Link className="admin-button-secondary" href="/admin/articles">Back to articles</Link>
      </div>
      <ContentForm action={saveArticleAction} contentType="article" item={article} />
    </AdminShell>
  );
}
