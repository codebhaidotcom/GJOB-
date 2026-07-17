// Category Listing Page

import { getLayout, escapeHTML } from '../utils/layout.js';

export async function onRequest(context) {
  const { params, env } = context;
  const slug = params.slug;
  const url = new URL(context.request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const limit = 25;
  const offset = (page - 1) * limit;

  const cat = await env.DB.prepare(
    'SELECT * FROM categories WHERE slug = ?'
  ).bind(slug).first();

  if (!cat) return new Response('Category not found', { status: 404 });

  const total = await env.DB.prepare(
    "SELECT COUNT(*) as count FROM posts WHERE category_id = ? AND status = 'published'"
  ).bind(cat.id).first();

  const posts = await env.DB.prepare(
    `SELECT title, slug, created_at, excerpt FROM posts 
     WHERE category_id = ? AND status = 'published' 
     ORDER BY created_at DESC LIMIT ? OFFSET ?`
  ).bind(cat.id, limit, offset).all();

  const totalPages = Math.ceil(total.count / limit);

  const content = `
    <h1 style="color:#0d47a1; margin:20px 0;">${escapeHTML(cat.name)}</h1>
    <p style="color:#666; margin-bottom:20px;">Total ${total.count} posts in this category</p>
    <div class="post-table">
      ${posts.results.map(p => `
        <div class="table-row">
          <div class="row-main">
            <a href="/jobs/${p.slug}/" class="row-title">${escapeHTML(p.title)}</a>
            ${p.excerpt ? `<p class="row-excerpt">${escapeHTML(p.excerpt.substring(0, 120))}...</p>` : ''}
          </div>
          <div class="row-meta">
            <span>📅 ${new Date(p.created_at).toLocaleDateString('en-IN')}</span>
          </div>
        </div>
      `).join('')}
      ${posts.results.length === 0 ? '<div class="table-row empty">No posts yet in this category.</div>' : ''}
    </div>
    <div class="pagination">
      ${page > 1 ? `<a href="/category/${slug}/?page=${page-1}" class="page-btn">← Previous</a>` : ''}
      <span class="page-info">Page ${page} of ${totalPages}</span>
      ${page < totalPages ? `<a href="/category/${slug}/?page=${page+1}" class="page-btn">Next →</a>` : ''}
    </div>
  `;

  return new Response(getLayout(env, cat.name + ' – ' + env.SITE_NAME, content, `
    <meta name="description" content="${escapeHTML(cat.name)} updates on ${env.SITE_NAME}. Latest notifications and alerts.">
    <link rel="canonical" href="${env.SITE_URL}/category/${slug}/">
  `), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
