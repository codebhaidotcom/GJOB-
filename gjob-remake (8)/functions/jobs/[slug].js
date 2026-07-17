// Production Job Detail Page with Q&A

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
      return new Response(render404(env), { status: 404, headers: { 'Content-Type': 'text/html' } });
    }

    await env.DB.prepare('UPDATE posts SET views = views + 1 WHERE id = ?').bind(post.id).run();
    post.views = (post.views || 0) + 1;

    // Get related posts
    const related = await env.DB.prepare(
      `SELECT title, slug FROM posts 
       WHERE category_id = ? AND slug != ? AND status = 'published' 
       ORDER BY created_at DESC LIMIT 6`
    ).bind(post.category_id, slug).all();

    const html = renderPostDetail(env, post, related.results || []);
    return new Response(html, { 
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } 
    });

  } catch (e) {
    return new Response(`<h1 style="color:red; padding:40px;">Error: ${e.message}</h1>`, { status: 500 });
  }
}

function esc(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderPostDetail(env, post, related) {
  const siteUrl = env.SITE_URL || 'https://gjob.pages.dev';
  const canonical = `${siteUrl}/jobs/${post.slug}/`;
  const shareText = encodeURIComponent(`${post.title} - Apply Online on GJob.in`);
  const shareUrl = encodeURIComponent(canonical);

  // Build Q&A from content
  const qaSection = generateQA(post);

  // Build countdown
  let countdownHTML = '';
  if (post.last_date || post.exam_date || post.result_date) {
    const now = new Date();
    const dates = [
      { date: post.last_date, title: 'Last Date to Apply', label: 'Hurry! Apply before deadline', color: '#c41e3a' },
      { date: post.exam_date, title: 'Exam Date', label: 'Get ready for your exam', color: '#007bff' },
      { date: post.result_date, title: 'Result Date', label: 'Results coming soon', color: '#28a745' }
    ].filter(d => d.date && new Date(d.date) > now);

    if (dates.length > 0) {
      dates.sort((a, b) => new Date(a.date) - new Date(b.date));
      const target = new Date(dates[0].date);
      countdownHTML = `<div class="countdown-box" style="background:${dates[0].color};color:white;padding:24px;border-radius:12px;margin:20px 0;text-align:center;">
        <h2 style="font-size:1.3rem; margin-bottom:8px;">⏳ ${dates[0].title}</h2>
        <p style="opacity:0.9; margin-bottom:16px;">${dates[0].label}</p>
        <div class="timer" data-target="${target.toISOString()}" style="font-size:2rem; font-weight:800; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
          <div style="background:rgba(255,255,255,0.2); padding:10px 16px; border-radius:8px; min-width:60px;">
            <span style="font-size:1.8rem; display:block;" class="days">00</span>
            <span style="font-size:0.75rem; opacity:0.8;">DAYS</span>
          </div>
          <div style="background:rgba(255,255,255,0.2); padding:10px 16px; border-radius:8px; min-width:60px;">
            <span style="font-size:1.8rem; display:block;" class="hours">00</span>
            <span style="font-size:0.75rem; opacity:0.8;">HOURS</span>
          </div>
          <div style="background:rgba(255,255,255,0.2); padding:10px 16px; border-radius:8px; min-width:60px;">
            <span style="font-size:1.8rem; display:block;" class="minutes">00</span>
            <span style="font-size:0.75rem; opacity:0.8;">MINS</span>
          </div>
          <div style="background:rgba(255,255,255,0.2); padding:10px 16px; border-radius:8px; min-width:60px;">
            <span style="font-size:1.8rem; display:block;" class="seconds">00</span>
            <span style="font-size:0.75rem; opacity:0.8;">SECS</span>
          </div>
        </div>
        <p style="margin-top:12px; font-size:1.1rem;"><strong>📅 ${target.toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}</strong></p>
      </div>`;
    }
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#c41e3a">
  <title>${esc(post.title)} - Apply Online | GJob.in</title>
  <meta name="description" content="${esc(post.excerpt || post.title + ' - Check eligibility, important dates, application fee, age limit and apply online on GJob.in')}">
  <meta name="keywords" content="${esc(post.title)}, sarkari result, government jobs, sarkari naukri, ${esc(post.category_name)}, apply online">
  <meta property="og:title" content="${esc(post.title)} - Apply Online | GJob.in">
  <meta property="og:description" content="${esc(post.excerpt || 'Apply online for ' + post.title + '. Check all details on GJob.in')}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="GJob.in">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(post.title)}">
  <meta name="twitter:description" content="${esc(post.excerpt || 'Apply online on GJob.in')}">
  <link rel="canonical" href="${canonical}">
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">${generateJobSchema(post, env)}</script>
</head>
<body>
  <div class="announcement-bar">🎯 India\'s #1 Fast Job Portal | Get Sarkari Naukri Alerts Instantly!</div>

  <header class="site-header">
    <a href="/" class="site-brand"><span class="brand-icon">G</span><span>GJob.in</span></a>
    <div class="site-tagline">WWW.GJOB.IN - Sarkari Result, Jobs, Admit Card & Results</div>
  </header>

  <button class="mobile-menu-btn" onclick="document.querySelector('.main-nav').classList.toggle('active')">☰</button>
  <nav class="main-nav">
    <a href="/">🏠 Home</a>
    <a href="/jobs/">💼 Latest Jobs</a>
    <a href="/results/">🏆 Results</a>
    <a href="/admit-card/">🎫 Admit Card</a>
    <a href="/answer-key/">🔑 Answer Key</a>
    <a href="/syllabus/">📚 Syllabus</a>
    <a href="/contact">📞 Contact</a>
  </nav>

  <div class="container">
    <div class="flash-news">📢 Stay Updated: Always refresh GJob.in for fast alerts on new job notifications!</div>

    <div class="post-detail-container">
      <div class="post-detail-header">
        <h1>${esc(post.title)}</h1>
        <div class="post-meta-bar">
          <span>📅 ${new Date(post.created_at).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</span>
          <span>🏷️ ${esc(post.category_name)}</span>
          <span>👁️ ${post.views} Views</span>
          <span>🔄 Updated: ${new Date(post.updated_at).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</span>
        </div>
      </div>

      <div class="share-bar">
        <a href="https://wa.me/?text=${shareText}%20${shareUrl}" class="share-btn share-whatsapp" target="_blank">📱 WhatsApp</a>
        <a href="https://t.me/share/url?url=${shareUrl}&text=${shareText}" class="share-btn share-telegram" target="_blank">✈️ Telegram</a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" class="share-btn share-facebook" target="_blank">📘 Facebook</a>
        <a href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}" class="share-btn share-twitter" target="_blank">🐦 Twitter</a>
        <button onclick="navigator.clipboard.writeText('${canonical}'); alert('Link copied!')" class="share-btn share-copy">📋 Copy Link</button>
      </div>

      <div class="post-content-body">
        ${countdownHTML}

        <div class="ad-slot-inline">📢 Advertisement Space - Top Content</div>

        <h2>📋 ${esc(post.title)} - Short Details</h2>
        <p>${esc(post.excerpt || 'Get complete details about ' + post.title + ' including eligibility, important dates, application fee, and how to apply online.')}</p>

        ${post.important_dates ? `<div class="important-box">
          <h3>📅 Important Dates</h3>
          <div style="font-size:1.1rem; line-height:2;">${esc(post.important_dates).replace(/\n/g, '<br>')}</div>
        </div>` : ''}

        <div class="ad-slot-inline">📢 Advertisement Space - Middle Content</div>

        ${post.application_fee ? `<h3>💰 Application Fee</h3><p style="font-size:1.15rem; background:#f8f9fa; padding:16px; border-radius:8px;">${esc(post.application_fee)}</p>` : ''}
        ${post.age_limit ? `<h3>🎂 Age Limit</h3><p style="font-size:1.15rem; background:#f8f9fa; padding:16px; border-radius:8px;">${esc(post.age_limit)}</p>` : ''}
        ${post.eligibility ? `<h3>🎓 Eligibility Criteria</h3><p style="font-size:1.15rem; background:#f8f9fa; padding:16px; border-radius:8px;">${esc(post.eligibility)}</p>` : ''}

        ${post.content ? `<div style="margin:30px 0;">${post.content}</div>` : ''}

        <div class="ad-slot-inline">📢 Advertisement Space - Before Actions</div>

        <h2>📝 How to Apply Online</h2>
        <ol style="font-size:1.1rem; line-height:2; padding-left:30px;">
          <li>Read the full notification carefully before applying</li>
          <li>Check your eligibility (Age, Education, Category)</li>
          <li>Collect required documents (Photo, Signature, ID Proof)</li>
          <li>Click on <strong>"Apply Online"</strong> button below</li>
          <li>Fill the application form with correct details</li>
          <li>Upload documents as per specifications</li>
          <li>Pay the application fee online</li>
          <li>Submit the form and take a printout</li>
        </ol>

        <div class="action-bar">
          ${post.apply_link ? `<a href="${esc(post.apply_link)}" class="action-btn btn-apply" target="_blank" rel="nofollow noopener">📝 Apply Online Now</a>` : ''}
          ${post.official_link ? `<a href="${esc(post.official_link)}" class="action-btn btn-official" target="_blank" rel="nofollow noopener">🔗 Official Website</a>` : ''}
          ${post.notification_link ? `<a href="${esc(post.notification_link)}" class="action-btn btn-notify" target="_blank" rel="nofollow noopener">📄 Download Notification</a>` : ''}
        </div>

        ${qaSection}

        <div class="disclaimer-box">
          <strong>⚠️ Important Notice:</strong> All information provided here is for reference purposes only. Always verify details from the official notification/website before applying. GJob.in is not responsible for any discrepancies or changes made by the recruiting organization.
        </div>
      </div>
    </div>

    <div class="ad-slot">📢 Advertisement Space - Bottom</div>

    ${related.length > 0 ? `<div class="related-posts">
      <h3>🔥 Related Posts You May Like</h3>
      <ul class="related-list">
        ${related.map(r => `<li><a href="/jobs/${r.slug}/">▸ ${esc(r.title)}</a></li>`).join('')}
      </ul>
    </div>` : ''}
  </div>

  <div class="notification-bell" onclick="alert('Job alerts coming soon! Subscribe to get notified.')">🔔</div>
  <div class="scroll-top" id="scrollTop" onclick="window.scrollTo({top:0, behavior:'smooth'})">↑</div>

  <footer class="site-footer">
    <div class="footer-grid">
      <div class="footer-col">
        <h4>🎯 GJob.in</h4>
        <p style="color:rgba(255,255,255,0.7); margin-bottom:15px;">India\'s fastest growing government job portal providing timely updates on Sarkari Naukri, Results, Admit Cards & more.</p>
      </div>
      <div class="footer-col">
        <h4>📋 Quick Links</h4>
        <a href="/">Home</a><a href="/jobs/">Latest Jobs</a><a href="/results/">Results</a>
        <a href="/admit-card/">Admit Card</a><a href="/answer-key/">Answer Key</a><a href="/syllabus/">Syllabus</a>
      </div>
      <div class="footer-col">
        <h4>📑 Important</h4>
        <a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a>
        <a href="/disclaimer">Disclaimer</a><a href="/terms">Terms</a><a href="/sitemap.xml">Sitemap</a>
      </div>
      <div class="footer-col">
        <h4>🔥 Popular</h4>
        <a href="/category/latest-jobs/">SSC Jobs</a><a href="/category/latest-jobs/">UPSC Jobs</a>
        <a href="/category/latest-jobs/">Railway Jobs</a><a href="/category/latest-jobs/">Bank Jobs</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 GJob.in | India\'s Fast Job Portal Network</p>
      <p>All Rights Reserved. Not affiliated with any government organization.</p>
    </div>
  </footer>

  <script src="/assets/js/app.js"></script>
  <script src="/assets/js/countdown.js"></script>
</body>
</html>`;

  return html;
}

function generateQA(post) {
  const questions = [];

  if (post.title) {
    questions.push({
      q: `What is ${esc(post.title)}?`,
      a: `${esc(post.title)} is a government recruitment notification. Interested candidates can apply online through the official website. Check eligibility, important dates, and application fee before applying.`
    });
  }

  if (post.last_date) {
    questions.push({
      q: `What is the last date to apply for ${esc(post.title)}?`,
      a: `The last date to apply online for ${esc(post.title)} is <strong>${new Date(post.last_date).toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}</strong>. Candidates are advised to apply before the deadline.`
    });
  }

  if (post.eligibility) {
    questions.push({
      q: `What is the eligibility criteria for ${esc(post.title)}?`,
      a: `The eligibility criteria for ${esc(post.title)} is: <strong>${esc(post.eligibility)}</strong>. Candidates must fulfill all eligibility conditions before applying.`
    });
  }

  if (post.age_limit) {
    questions.push({
      q: `What is the age limit for ${esc(post.title)}?`,
      a: `The age limit for ${esc(post.title)} is <strong>${esc(post.age_limit)}</strong>. Age relaxation is applicable as per government rules for reserved categories.`
    });
  }

  if (post.application_fee) {
    questions.push({
      q: `What is the application fee for ${esc(post.title)}?`,
      a: `The application fee for ${esc(post.title)} is as follows: <strong>${esc(post.application_fee)}</strong>. Fee can be paid online through Debit Card, Credit Card, Net Banking, or UPI.`
    });
  }

  if (post.exam_date) {
    questions.push({
      q: `When is the exam date for ${esc(post.title)}?`,
      a: `The exam date for ${esc(post.title)} is scheduled for <strong>${new Date(post.exam_date).toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}</strong>. Admit card will be released before the exam.`
    });
  }

  questions.push({
    q: `How can I apply for ${esc(post.title)}?`,
    a: `You can apply for ${esc(post.title)} by visiting the official website and clicking on the Apply Online link. Fill the application form, upload documents, pay the fee, and submit before the last date.`
  });

  questions.push({
    q: `Where can I check the official notification for ${esc(post.title)}?`,
    a: `The official notification for ${esc(post.title)} can be downloaded from the official website or by clicking the "Download Notification" button on this page.`
  });

  if (questions.length === 0) return '';

  return `<div class="qa-section">
    <h2>❓ Frequently Asked Questions (FAQs)</h2>
    ${questions.map((qa, i) => `
      <div class="qa-item">
        <div class="qa-question">${qa.q}</div>
        <div class="qa-answer">${qa.a}</div>
      </div>
    `).join('')}
  </div>`;
}

function generateJobSchema(post, env) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": post.title,
    "description": post.excerpt || post.content?.replace(/<[^>]+>/g, '').substring(0, 200) || '',
    "datePosted": post.created_at,
    "validThrough": post.last_date,
    "employmentType": "FULL_TIME",
    "hiringOrganization": {
      "@type": "Organization",
      "name": env.SITE_NAME || "GJob.in",
      "sameAs": env.SITE_URL || "https://gjob.pages.dev"
    },
    "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressCountry": "IN" } },
    "educationRequirements": post.eligibility || '',
    "experienceRequirements": "Fresher",
    "industry": "Government"
  });
}

function render404(env) {
  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>404 - Not Found | GJob.in</title><link rel="stylesheet" href="/assets/css/style.css"></head>
<body>
  <div class="site-header"><a href="/" class="site-brand"><span class="brand-icon">G</span><span>GJob.in</span></a></div>
  <div class="container" style="text-align:center; padding:80px 20px;">
    <h1 style="font-size:4rem; color:var(--primary); margin-bottom:20px;">404</h1>
    <h2 style="margin-bottom:20px;">Page Not Found</h2>
    <p style="color:var(--text-light); margin-bottom:30px; font-size:1.1rem;">The page you are looking for does not exist or has been removed.</p>
    <a href="/" class="action-btn btn-apply">← Back to Home</a>
  </div>
</body></html>`;
}
