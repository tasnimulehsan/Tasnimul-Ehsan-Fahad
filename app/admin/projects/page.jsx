import Link from "next/link";
import AdminShell from "../../../components/admin/AdminShell";
import { setContentStatusAction } from "../actions";
import { listContent, requirePortfolioAdmin } from "../../../lib/supabase/admin";

export default async function ProjectsAdminPage() {
  const { accessToken, user } = await requirePortfolioAdmin();
  const projects = await listContent(accessToken, "projects");

  return (
    <AdminShell email={user.email}>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Content</p>
          <h1>Projects</h1>
        </div>
        <Link className="admin-button" href="/admin/projects/new">Add project</Link>
      </div>

      <div className="admin-panel">
        {projects.length === 0 ? (
          <p className="admin-empty">No projects yet. Add a demo project to get started.</p>
        ) : (
          <table className="admin-list">
            <thead>
              <tr><th>Title</th><th>Category</th><th>Year</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>{project.title}</td>
                  <td>{project.category}</td>
                  <td>{project.year || "—"}</td>
                  <td><span className={`admin-badge ${project.status === "published" ? "admin-badge-published" : ""}`}>{project.status}</span></td>
                  <td>
                    <Link href={`/admin/projects/${project.id}`}>Edit</Link>
                    <form action={setContentStatusAction} style={{ display: "inline", marginLeft: 12 }}>
                      <input type="hidden" name="table" value="projects" />
                      <input type="hidden" name="id" value={project.id} />
                      <input type="hidden" name="status" value={project.status === "published" ? "draft" : "published"} />
                      <button className="admin-logout" type="submit">
                        {project.status === "published" ? "Unpublish" : "Publish"}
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
