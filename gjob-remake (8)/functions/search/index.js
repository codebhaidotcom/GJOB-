// Search Page

import { getLayout, escapeHTML } from '../utils/layout.js';

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  let results = [];

  if (q) {
    try {
      const fts = await env.DB.prepare(
        `SELECT p.*, c.name as category_name, c.slug as category_slug 
         FROM posts_fts fts 
         JOIN posts p ON fts.rowid = p.id 
         LEFT JOIN categories c ON p.category_id = c.id 
         WHERE posts_fts MATCH ? AND p.status = 'published' 
         ORDER BY rank LIMIT 30`
      ).bind(q).all();
      results = fts.results || [];
    } catch (e) {
      const fallback = await env.DB.prepare(
        `SELECT p.*, c.name as category_name, c.slug as category_slug 
         FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
         WHERE p.status = 'published' AND (p.title LIKE ? OR p.content LIKE ?) 
         LIMIT 30`
      ).bind(`%${q}%`, `%${q}%`).all();
      results = fallback.results || [];
    }
  }

  const content = `
    <div class="search-section" style="margin-bottom:24px;">
      <h2>🔍 Search Results</h2>
      <form class="search-container" action="/search/" method="get" style="margin-top:16px;">
        <input type="text" name="q" class="search-input" value="${escapeHTML(q)}" placeholder="Search jobs, results, admit cards...">
        <button type="submit" class="search-btn">🔍 Search</button>
      </form>
    </div>

    ${q ? `<h2 style="color:var(--primary-dark); margin:20px 0;">Results for "${escapeHTML(q)}" (${results.length} found)</h2>` : '<h2 style="color:var(--primary-dark); margin:20px 0;">Search Government Jobs</h2>'}

    <div class="post-table">
      ${results.map(p => `
        <div class="table-row">
          <div class="row-main">
            <a href="/jobs/${p.slug}/" class="row-title">${escapeHTML(p.title)}</a>
            <span class="row-cat">${escapeHTML(p.category_name)}</span>
          </div>
          <div class="row-meta">
            <span>📅 ${new Date(p.created_at).toLocaleDateString('en-IN')}</span>
            <span>👁️ ${p.views} views</span>
          </div>
        </div>
      `).join('')}
      ${results.length === 0 && q ? '<div class="table-row empty">No results found. Try different keywords like "SSC", "Railway", "Bank", etc.</div>' : ''}
    </div>
  `;

  return new Response(getLayout(env, `Search "${q}" - ${env.SITE_NAME}`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
