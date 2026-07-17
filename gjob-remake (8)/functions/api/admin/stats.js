// Admin Stats API

import { verifyAdmin } from '../../utils/auth.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (!verifyAdmin(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const total = await env.DB.prepare("SELECT COUNT(*) as count FROM posts").first();
  const published = await env.DB.prepare("SELECT COUNT(*) as count FROM posts WHERE status = 'published'").first();
  const drafts = await env.DB.prepare("SELECT COUNT(*) as count FROM posts WHERE status = 'draft'").first();
  const views = await env.DB.prepare("SELECT SUM(views) as total FROM posts").first();
  const trending = await env.DB.prepare("SELECT COUNT(*) as count FROM posts WHERE is_trending = 1").first();

  return new Response(JSON.stringify({
    total: total.count,
    published: published.count,
    drafts: drafts.count,
    views: views.total || 0,
    trending: trending.count
  }), { headers: { 'Content-Type': 'application/json' } });
}
