// GJob.in - Sarkari Result Style Homepage

import { getLayout, escapeHTML, generateMetaTags } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;

  try {
    const catResult = await env.DB.prepare(
      'SELECT * FROM categories ORDER BY sort_order'
    ).all();
    const categories = catResult?.results || catResult || [];

    const catsWithPosts = [];
    for (const cat of categories) {
      const postResult = await env.DB.prepare(
        `SELECT title, slug, created_at, views FROM posts 
         WHERE category_id = ? AND status = 'published' 
         ORDER BY created_at DESC LIMIT 8`
      ).bind(cat.id).all();

      const posts = postResult?.results || postResult || [];
      catsWithPosts.push({ ...cat, posts });
    }

    const trendResult = await env.DB.prepare(
      `SELECT title, slug, views FROM posts 
       WHERE status = 'published' 
       ORDER BY is_trending DESC, views DESC, created_at DESC 
       LIMIT 10`
    ).all();
    const trending = trendResult?.results || trendResult || [];

    const latestResult = await env.DB.prepare(
      `SELECT p.title, p.slug, p.created_at, c.name as category_name 
       FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.status = 'published' 
       ORDER BY p.created_at DESC LIMIT 15`
    ).all();
    const latest = latestResult?.results || latestResult || [];

    const html = renderHomepage(env, catsWithPosts, trending, latest);
    return new Response(html, { 
      headers: { 
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=300'
      } 
    });

  } catch (e) {
    return new Response(`<h1 style="color:red; padding:40px;">Error: ${escapeHTML(e.message)}</h1>`, { 
      status: 500,
      headers: { 'Content-Type': 'text/html' } 
    });
  }
}

function renderHomepage(env, categories, trending, latest) {
  const siteName = env.SITE_NAME || "GJob.in";
  const title = `${siteName} - Latest Sarkari Jobs, Results, Admit Cards 2026`;

  const meta = generateMetaTags(title, 
    `${siteName} is India\'s #1 Fast Job Portal for latest government jobs (Sarkari Naukri), exam results, admit cards, answer keys, and syllabus.`,
    env.SITE_URL + '/'
  );

  // Important links colored boxes
  const importantLinks = `
    <div class="important-links">
      <div class="link-box green"><a href="/jobs/">📋 Latest Jobs</a></div>
      <div class="link-box blue"><a href="/results/">🏆 Results</a></div>
      <div class="link-box red"><a href="/admit-card/">🎫 Admit Card</a></div>
      <div class="link-box pink"><a href="/answer-key/">🔑 Answer Key</a></div>
      <div class="link-box orange"><a href="/syllabus/">📚 Syllabus</a></div>
      <div class="link-box purple"><a href="/contact">📞 Contact Us</a></div>
    </div>
  `;

  // Trending box
  const trendingHTML = trending.length > 0 ? `
    <div class="trending-box">
      <div class="trending-title">🔥 Trending Now (Most Viewed)</div>
      <div class="trending-list">
        ${trending.map(p => `
          <a href="/jobs/${p.slug}/" class="trending-item">${escapeHTML(p.title)}</a>
        `).join('')}
      </div>
    </div>
  ` : '';

  // Latest updates table
  const latestHTML = latest.length > 0 ? `
    <div class="post-table">
      <div class="table-header">⚡ Latest Updates - All Government Jobs</div>
      ${latest.map(p => `
        <div class="table-row">
          <div>
            <a href="/jobs/${p.slug}/" class="row-title">${escapeHTML(p.title)}</a>
          </div>
          <span class="row-date">📅 ${new Date(p.created_at).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'2-digit'})}</span>
        </div>
      `).join('')}
    </div>
  ` : '';

  // 3-column categories
  const categorySections = `
    <div class="category-sections">
      ${categories.map(cat => `
        <div class="category-box">
          <div class="category-header">${escapeHTML(cat.name)}</div>
          <ul class="category-list">
            ${cat.posts.map(post => `
              <li><a href="/jobs/${post.slug}/">${escapeHTML(post.title)}</a></li>
            `).join('')}
            ${cat.posts.length === 0 ? '<li><a href="#">No updates yet</a></li>' : ''}
          </ul>
        </div>
      `).join('')}
    </div>
  `;

  const content = `
    ${importantLinks}
    ${trendingHTML}
    ${latestHTML}
    ${categorySections}
    <div class="ad-slot">📢 Advertisement Space - AdSense Ready</div>
  `;

  return getLayout(env, title, content, meta);
}
