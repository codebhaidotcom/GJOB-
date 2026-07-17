// Jobs Listing Page

import { getLayout, escapeHTML } from '../utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const url = new URL(context.request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const limit = 20;
  const offset = (page - 1) * limit;

  const total = await env.DB.prepare(
    "SELECT COUNT(*) as count FROM posts WHERE status = 'published'"
  ).first();

  const posts = await env.DB.prepare(
    `SELECT p.*, c.name as category_name, c.slug as category_slug 
     FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
     WHERE p.status = 'published' 
     ORDER BY p.created_at DESC LIMIT ? OFFSET ?`
  ).bind(limit, offset).all();

  const totalPages = Math.ceil(total.count / limit);

  const content = `
    <h1 style="color:var(--primary-dark); margin:20px 0; font-size:1.6rem; display:flex; align-items:center; gap:10px;">
      💼 Latest Government Jobs
    </h1>
    <p style="color:var(--text-light); margin-bottom:20px;">Total ${total.count} jobs available. Page ${page} of ${totalPages}</p>

    <div class="post-table">
      ${posts.results.map(p => `
        <div class="table-row">
          <div class="row-main">
            <a href="/jobs/${p.slug}/" class="row-title">${escapeHTML(p.title)}</a>
            <span class="row-cat">${escapeHTML(p.category_name)}</span>
            ${p.excerpt ? `<p class="row-excerpt">${escapeHTML(p.excerpt.substring(0, 120))}...</p>` : ''}
          </div>
          <div class="row-meta">
            <span>📅 ${new Date(p.created_at).toLocaleDateString('en-IN')}</span>
            ${p.last_date ? `<span>⏳ Last: ${new Date(p.last_date).toLocaleDateString('en-IN')}</span>` : ''}
            <span>👁️ ${p.views} views</span>
          </div>
        </div>
      `).join('')}
      ${posts.results.length === 0 ? '<div class="table-row empty">No jobs posted yet. Check back soon!</div>' : ''}
    </div>

    <div class="pagination">
      ${page > 1 ? `<a href="/jobs/?page=${page-1}" class="page-btn">← Previous</a>` : ''}
      <span class="page-info">Page ${page} of ${totalPages}</span>
      ${page < totalPages ? `<a href="/jobs/?page=${page+1}" class="page-btn">Next →</a>` : ''}
    </div>

    <div class="ad-slot">📢 Advertisement Space</div>
  `;

  return new Response(getLayout(env, 'Latest Government Jobs - ' + env.SITE_NAME, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
