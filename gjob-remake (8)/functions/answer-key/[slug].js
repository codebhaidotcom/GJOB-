// Category Detail Page

export async function onRequest(context) {
  const { params, env } = context;
  const slug = params.slug;

  try {
    const post = await env.DB.prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.slug = ? AND p.status = 'published'`
    ).bind(slug).first();

    if (!post) {
      return new Response('<h1>404 - Not Found</h1><p>Post not found. <a href="/">Go Home</a></p>', { 
        status: 404, 
        headers: { 'Content-Type': 'text/html' } 
      });
    }

    await env.DB.prepare('UPDATE posts SET views = views + 1 WHERE id = ?').bind(post.id).run();
    post.views = (post.views || 0) + 1;

    function esc(str) {
      if (!str) return '';
      return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(post.title)} - GJob.in</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <div class="header">
    <a href="/" class="logo">GJob.in<small>WWW.GJOB.IN</small></a>
  </div>
  <nav class="nav-bar">
    <a href="/">Home</a>
    <a href="/jobs/">Latest Jobs</a>
    <a href="/results/">Results</a>
    <a href="/admit-card/">Admit Card</a>
    <a href="/answer-key/">Answer Key</a>
    <a href="/syllabus/">Syllabus</a>
  </nav>
  <div class="container">
    <div class="post-detail">
      <div class="post-header">${esc(post.title)}</div>
      <div class="post-meta">
        📅 ${new Date(post.created_at).toLocaleDateString('en-IN')} | 
        🏷️ ${esc(post.category_name)} | 
        👁️ ${post.views} Views
      </div>
      <div class="post-content">
        ${post.important_dates ? `<div class="detail-table"><table><tr><th>📅 Important Dates</th></tr><tr><td>${esc(post.important_dates).replace(/\n/g, '<br>')}</td></tr></table></div>` : ''}
        ${post.application_fee ? `<div class="detail-table"><table><tr><th>💰 Application Fee</th></tr><tr><td>${esc(post.application_fee)}</td></tr></table></div>` : ''}
        ${post.age_limit ? `<div class="detail-table"><table><tr><th>🎂 Age Limit</th></tr><tr><td>${esc(post.age_limit)}</td></tr></table></div>` : ''}
        ${post.eligibility ? `<div class="detail-table"><table><tr><th>🎓 Eligibility</th></tr><tr><td>${esc(post.eligibility)}</td></tr></table></div>` : ''}
        ${post.content ? `<div style="margin:20px 0;">${post.content}</div>` : ''}
        <div class="action-buttons">
          ${post.apply_link ? `<a href="${esc(post.apply_link)}" class="action-btn btn-apply" target="_blank">📝 Apply Online</a>` : ''}
          ${post.official_link ? `<a href="${esc(post.official_link)}" class="action-btn btn-official" target="_blank">🔗 Official Website</a>` : ''}
          ${post.notification_link ? `<a href="${esc(post.notification_link)}" class="action-btn btn-notify" target="_blank">📄 Notification</a>` : ''}
        </div>
      </div>
    </div>
    <div class="ad-slot">📢 Advertisement Space</div>
  </div>
  <footer class="footer">
    <p>© 2026 GJob.in | India\'s Fast Job Portal</p>
  </footer>
</body>
</html>`;

    return new Response(html, { 
      headers: { 'Content-Type': 'text/html; charset=utf-8' } 
    });

  } catch (e) {
    return new Response(`<h1>Error: ${esc(e.message)}</h1>`, { 
      status: 500,
      headers: { 'Content-Type': 'text/html' } 
    });
  }
}
