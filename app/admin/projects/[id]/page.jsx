import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "../../../../components/admin/AdminShell";
import ContentForm from "../../../../components/admin/ContentForm";
import { saveProjectAction } from "../../actions";
import { getContent, requirePortfolioAdmin } from "../../../../lib/supabase/admin";

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const { accessToken, user } = await requirePortfolioAdmin();
  const project = await getContent(accessToken, "projects", id);
  if (!project) notFound();

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Projects / Edit</p>
          <h1>Edit project</h1>
        </div>
        <Link className="admin-button-secondary" href="/admin/projects">Back to projects</Link>
      </div>
      <ContentForm action={saveProjectAction} contentType="project" item={project} />
    </AdminShell>
  );
}
