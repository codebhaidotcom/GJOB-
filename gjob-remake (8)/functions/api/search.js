// Search API

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';

  if (!q) {
    return new Response(JSON.stringify([]), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const results = await env.DB.prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM posts_fts fts 
       JOIN posts p ON fts.rowid = p.id 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE posts_fts MATCH ? AND p.status = 'published' 
       ORDER BY rank LIMIT 30`
    ).bind(q).all();

    return new Response(JSON.stringify(results.results), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    const fallback = await env.DB.prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.status = 'published' AND (p.title LIKE ? OR p.content LIKE ?) 
       LIMIT 30`
    ).bind(`%${q}%`, `%${q}%`).all();

    return new Response(JSON.stringify(fallback.results), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
