// Debug API - Check database state

export async function onRequest(context) {
  const { env } = context;

  try {
    // Check all posts
    const postsResult = await env.DB.prepare(
      "SELECT id, title, slug, category_id, status, created_at FROM posts"
    ).all();
    const posts = postsResult?.results || postsResult || [];

    // Check categories
    const catsResult = await env.DB.prepare(
      "SELECT * FROM categories"
    ).all();
    const categories = catsResult?.results || catsResult || [];

    // Check published posts only
    const publishedResult = await env.DB.prepare(
      "SELECT id, title, category_id, status FROM posts WHERE status = 'published'"
    ).all();
    const published = publishedResult?.results || publishedResult || [];

    // Check with exact case
    const publishedExactResult = await env.DB.prepare(
      "SELECT id, title, category_id, status FROM posts WHERE status = 'published' COLLATE NOCASE"
    ).all();
    const publishedExact = publishedExactResult?.results || publishedExactResult || [];

    return new Response(JSON.stringify({
      total_posts: posts.length,
      total_categories: categories.length,
      published_posts: published.length,
      published_posts_nocase: publishedExact.length,
      all_posts: posts,
      all_categories: categories,
      env_vars: {
        site_name: env.SITE_NAME,
        site_url: env.SITE_URL
      }
    }, null, 2), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e) {
    return new Response(JSON.stringify({
      error: e.message,
      stack: e.stack
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
