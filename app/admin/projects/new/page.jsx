import Link from "next/link";
import AdminShell from "../../../../components/admin/AdminShell";
import ContentForm from "../../../../components/admin/ContentForm";
import { saveProjectAction } from "../../actions";
import { requirePortfolioAdmin } from "../../../../lib/supabase/admin";

export default async function NewProjectPage() {
  const { user } = await requirePortfolioAdmin();

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Projects / New</p>
          <h1>Add a project</h1>
        </div>
        <Link className="admin-button-secondary" href="/admin/projects">Cancel</Link>
      </div>
      <ContentForm action={saveProjectAction} contentType="project" />
    </AdminShell>
  );
}
