// Homepage API Data

export async function onRequest(context) {
  const { env } = context;
  const categories = await env.DB.prepare(
    'SELECT * FROM categories ORDER BY sort_order'
  ).all();

  const trending = await env.DB.prepare(
    `SELECT title, slug, views FROM posts 
     WHERE status = 'published' AND is_trending = 1 
     ORDER BY views DESC LIMIT 5`
  ).all();

  return new Response(JSON.stringify({
    categories: categories.results,
    trending: trending.results
  }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
