// Single Post API

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');

  if (!slug) {
    return new Response(JSON.stringify({ error: 'Slug required' }), { status: 400 });
  }

  const post = await env.DB.prepare(
    `SELECT p.*, c.name as category_name, c.slug as category_slug 
     FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
     WHERE p.slug = ? AND p.status = 'published'`
  ).bind(slug).first();

  if (!post) {
    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  }

  await env.DB.prepare('UPDATE posts SET views = views + 1 WHERE id = ?').bind(post.id).run();

  return new Response(JSON.stringify(post), {
    headers: { 'Content-Type': 'application/json' }
  });
}
