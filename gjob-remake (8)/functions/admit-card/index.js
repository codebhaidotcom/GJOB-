// Admit Card Listing Page

import { getLayout, escapeHTML } from '../utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const url = new URL(context.request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const limit = 20;
  const offset = (page - 1) * limit;

  const cat = await env.DB.prepare("SELECT id FROM categories WHERE slug = 'admit-card'").first();
  if (!cat) return new Response('Category not found', { status: 404 });

  const total = await env.DB.prepare(
    "SELECT COUNT(*) as count FROM posts WHERE category_id = ? AND status = 'published'"
  ).bind(cat.id).first();

  const posts = await env.DB.prepare(
    `SELECT title, slug, created_at, exam_date FROM posts 
     WHERE category_id = ? AND status = 'published' 
     ORDER BY created_at DESC LIMIT ? OFFSET ?`
  ).bind(cat.id, limit, offset).all();

  const totalPages = Math.ceil(total.count / limit);

  const content = `
    <h1 style="color:#0d47a1; margin:20px 0;">Latest Admit Cards</h1>
    <div class="post-table">
      ${posts.results.map(p => `
        <div class="table-row">
          <div class="row-main">
            <a href="/admit-card/${p.slug}/" class="row-title">${escapeHTML(p.title)}</a>
          </div>
          <div class="row-meta">
            <span>📅 ${new Date(p.created_at).toLocaleDateString('en-IN')}</span>
            ${p.exam_date ? `<span>📝 Exam: ${new Date(p.exam_date).toLocaleDateString('en-IN')}</span>` : ''}
          </div>
        </div>
      `).join('')}
      ${posts.results.length === 0 ? '<div class="table-row empty">No admit cards available yet.</div>' : ''}
    </div>
    <div class="pagination">
      ${page > 1 ? `<a href="/admit-card/?page=${page-1}" class="page-btn">← Previous</a>` : ''}
      <span class="page-info">Page ${page} of ${totalPages}</span>
      ${page < totalPages ? `<a href="/admit-card/?page=${page+1}" class="page-btn">Next →</a>` : ''}
    </div>
  `;

  return new Response(getLayout(env, 'Latest Admit Cards – ' + env.SITE_NAME, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
