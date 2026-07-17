// Trending Posts API

export async function onRequest(context) {
  const { env } = context;
  const posts = await env.DB.prepare(
    `SELECT p.*, c.name as category_name, c.slug as category_slug 
     FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
     WHERE p.status = 'published' 
     ORDER BY p.views DESC, p.created_at DESC 
     LIMIT 10`
  ).all();

  return new Response(JSON.stringify(posts.results), {
    headers: { 'Content-Type': 'application/json' }
  });
}
