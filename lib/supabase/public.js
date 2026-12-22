function getPublicConfig() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;
  return { url: url.replace(/\/$/, ""), anonKey };
}

export async function getPublishedProjects() {
  const config = getPublicConfig();
  if (!config) return [];

  try {
    const params = new URLSearchParams({
      select: "title,slug,summary,category,year,external_url,cover_image_url,featured,sort_order",
      status: "eq.published",
      order: "sort_order.asc,year.desc",
    });
    const response = await fetch(`${config.url}/rest/v1/projects?${params}`, {
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
      },
      cache: "no-store",
    });

    if (!response.ok) return [];
    const projects = await response.json();
    return Array.isArray(projects) ? projects : [];
  } catch {
    return [];
  }
}
