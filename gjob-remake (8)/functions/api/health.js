// Health Check Endpoint

export async function onRequest(context) {
  const { env, request } = context;
  const startTime = Date.now();
  const checks = {};

  try {
    const dbStart = Date.now();
    await env.DB.prepare('SELECT 1').first();
    checks.database = { status: 'ok', latency_ms: Date.now() - dbStart };
  } catch (e) {
    checks.database = { status: 'error', message: e.message };
  }

  try {
    const ftsStart = Date.now();
    await env.DB.prepare("SELECT rowid FROM posts_fts LIMIT 1").first();
    checks.fts_search = { status: 'ok', latency_ms: Date.now() - ftsStart };
  } catch (e) {
    checks.fts_search = { status: 'error', message: e.message };
  }

  if (env.CACHE) {
    try {
      const kvStart = Date.now();
      await env.CACHE.put('health_check', 'ok', { expirationTtl: 60 });
      await env.CACHE.get('health_check');
      checks.kv_cache = { status: 'ok', latency_ms: Date.now() - kvStart };
    } catch (e) {
      checks.kv_cache = { status: 'error', message: e.message };
    }
  }

  try {
    const statsStart = Date.now();
    const totalPosts = await env.DB.prepare("SELECT COUNT(*) as count FROM posts WHERE status = 'published'").first();
    const totalCategories = await env.DB.prepare("SELECT COUNT(*) as count FROM categories").first();
    checks.stats = {
      status: 'ok',
      total_posts: totalPosts.count,
      total_categories: totalCategories.count,
      latency_ms: Date.now() - statsStart
    };
  } catch (e) {
    checks.stats = { status: 'error', message: e.message };
  }

  const requiredVars = ['SITE_URL', 'SITE_NAME', 'ADMIN_KEY', 'JWT_SECRET'];
  const missingVars = requiredVars.filter(v => !env[v]);
  checks.environment = {
    status: missingVars.length === 0 ? 'ok' : 'warn',
    missing: missingVars.length > 0 ? missingVars : undefined
  };

  const isHealthy = Object.values(checks).every(c => c.status === 'ok');

  return new Response(JSON.stringify({
    status: isHealthy ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    response_time_ms: Date.now() - startTime,
    version: '3.0.0',
    checks,
    urls: {
      sitemap: `${env.SITE_URL}/sitemap.xml`,
      rss: `${env.SITE_URL}/rss.xml`,
      robots: `${env.SITE_URL}/robots.txt`,
      admin: `${env.SITE_URL}/admin.html`
    }
  }, null, 2), {
    status: isHealthy ? 200 : 503,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'X-Health-Check': isHealthy ? 'PASS' : 'FAIL'
    }
  });
}
