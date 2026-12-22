export default function ContentForm({
  action,
  contentType,
  item,
}) {
  const isArticle = contentType === "article";

  return (
    <form action={action} className="admin-form-card">
      {item?.id && <input type="hidden" name="id" value={item.id} />}

      <label className="admin-field">
        Title
        <input name="title" defaultValue={item?.title || ""} required maxLength={140} />
      </label>

      <label className="admin-field">
        URL slug
        <input
          name="slug"
          defaultValue={item?.slug || ""}
          placeholder="Generated from the title if left blank"
          maxLength={160}
        />
      </label>

      <label className="admin-field">
        {isArticle ? "Short introduction" : "Project summary"}
        <textarea
          name={isArticle ? "excerpt" : "summary"}
          defaultValue={isArticle ? item?.excerpt || "" : item?.summary || ""}
          maxLength={isArticle ? 320 : 500}
          required
        />
      </label>

      {isArticle ? (
        <>
          <label className="admin-field">
            Article body (Markdown)
            <textarea
              name="body_markdown"
              defaultValue={item?.body_markdown || ""}
              rows={16}
              required
            />
          </label>
          <label className="admin-field">
            Tags (comma-separated)
            <input name="tags" defaultValue={(item?.tags || []).join(", ")} />
          </label>
        </>
      ) : (
        <>
          <label className="admin-field">
            Category
            <input name="category" defaultValue={item?.category || "Creative marketing"} required />
          </label>
          <label className="admin-field">
            Year
            <input
              name="year"
              type="number"
              min="2000"
              max="2100"
              defaultValue={item?.year || new Date().getFullYear()}
            />
          </label>
          <label className="admin-field">
            Project link
            <input
              name="external_url"
              type="url"
              defaultValue={item?.external_url || ""}
              placeholder="https://"
            />
          </label>
          <label className="admin-field">
            Display order
            <input name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} />
          </label>
          <label className="admin-checkbox">
            <input
              type="checkbox"
              name="featured"
              value="true"
              defaultChecked={item?.featured || false}
            />
            Feature this project
          </label>
        </>
      )}

      <label className="admin-field">
        Cover image URL (optional)
        <input
          name="cover_image_url"
          type="url"
          defaultValue={item?.cover_image_url || ""}
          placeholder="https://"
        />
      </label>

      <label className="admin-field">
        Publishing status
        <select name="status" defaultValue={item?.status || "draft"}>
          <option value="draft">Draft — only visible in admin</option>
          <option value="published">Published</option>
        </select>
      </label>

      {isArticle && item?.published_at && (
        <input type="hidden" name="published_at" value={item.published_at} />
      )}

      <div className="admin-form-actions">
        <button className="admin-button" type="submit">
          {item ? "Save changes" : "Create draft"}
        </button>
      </div>
    </form>
  );
}
