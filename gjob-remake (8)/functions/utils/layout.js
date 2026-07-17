// Production Layout with Full SEO & Social Sharing

export function getLayout(env, title, content, extraHead = '', extraScripts = '', breadcrumbs = []) {
  const siteName = env.SITE_NAME || "GJob.in";
  const siteUrl = env.SITE_URL || "https://gjob.pages.dev";
  const canonical = breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1].url : siteUrl + '/';

  const breadcrumbSchema = breadcrumbs.length > 0 ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }) : '';

  const breadcrumbHTML = breadcrumbs.length > 0 ? `
    <nav class="breadcrumb" style="background:#f8f9fa; padding:12px 20px; margin:10px 0; border-radius:8px; font-size:0.9rem;">
      <a href="/" style="color:#c41e3a; text-decoration:none; font-weight:600;">Home</a>
      ${breadcrumbs.slice(1).map((b, i) => 
        i < breadcrumbs.length - 2 
          ? ` <span style="color:#999;">›</span> <a href="${b.url}" style="color:#c41e3a; text-decoration:none; font-weight:600;">${esc(b.name)}</a>`
          : ` <span style="color:#999;">›</span> <span style="color:#666;">${esc(b.name)}</span>`
      ).join('')}
    </nav>
  ` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#c41e3a">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="author" content="GJob.in">
  <meta name="language" content="English">
  <meta name="revisit-after" content="1 days">
  <meta name="distribution" content="global">
  <meta name="rating" content="general">
  <link rel="manifest" href="/manifest.json">
  <link rel="icon" href="/favicon.ico">
  <link rel="apple-touch-icon" href="/assets/images/icon-192.png">
  <link rel="canonical" href="${canonical}">
  <title>${esc(title)}</title>
  ${extraHead}
  <link rel="stylesheet" href="/assets/css/style.css">

  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  </script>
</head>
<body>
  <div class="announcement-bar">
    🎯 India\'s #1 Fast Job Portal | Get Sarkari Naukri Alerts Instantly!
  </div>

  <header class="site-header">
    <a href="/" class="site-brand">
      <span class="brand-icon">G</span>
      <span>${esc(siteName)}</span>
    </a>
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
    <div class="search-section">
      <h2>🔍 Find Latest Government Jobs, Results & Admit Cards</h2>
      <div class="search-box">
        <input type="text" id="searchBox" placeholder="Search SSC, UPSC, Railway, Bank jobs..." autocomplete="off">
        <button onclick="window.location.href='/search/?q='+encodeURIComponent(document.getElementById('searchBox').value)">🔍 Search</button>
      </div>
    </div>

    <div class="flash-news">
      📢 Stay Updated: Always refresh ${esc(siteName)} for fast alerts on new job notifications, results, and admit cards!
    </div>

    ${breadcrumbHTML}
    ${content}
  </div>

  <!-- Notification Bell -->
  <div class="notification-bell" onclick="subscribeNotification()" title="Get Job Alerts">
    🔔
  </div>

  <!-- Scroll to Top -->
  <div class="scroll-top" id="scrollTop" onclick="window.scrollTo({top:0, behavior:'smooth'})">
    ↑
  </div>

  <footer class="site-footer">
    <div class="footer-grid">
      <div class="footer-col">
        <h4>🎯 ${esc(siteName)}</h4>
        <p style="color:rgba(255,255,255,0.7); margin-bottom:15px;">India\'s fastest growing government job portal providing timely updates on Sarkari Naukri, Results, Admit Cards & more.</p>
        <a href="/about">About Us</a>
        <a href="/contact">Contact Us</a>
        <a href="/careers">Careers</a>
      </div>
      <div class="footer-col">
        <h4>📋 Quick Links</h4>
        <a href="/">Home</a>
        <a href="/jobs/">Latest Jobs</a>
        <a href="/results/">Results</a>
        <a href="/admit-card/">Admit Card</a>
        <a href="/answer-key/">Answer Key</a>
        <a href="/syllabus/">Syllabus</a>
      </div>
      <div class="footer-col">
        <h4>📑 Important</h4>
        <a href="/privacy">Privacy Policy</a>
        <a href="/disclaimer">Disclaimer</a>
        <a href="/terms">Terms of Use</a>
        <a href="/dmca">DMCA</a>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/rss.xml">RSS Feed</a>
      </div>
      <div class="footer-col">
        <h4>🔥 Popular</h4>
        <a href="/category/latest-jobs/">SSC Jobs</a>
        <a href="/category/latest-jobs/">UPSC Jobs</a>
        <a href="/category/latest-jobs/">Railway Jobs</a>
        <a href="/category/latest-jobs/">Bank Jobs</a>
        <a href="/category/latest-jobs/">Defence Jobs</a>
        <a href="/category/latest-jobs/">State Govt Jobs</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 ${esc(siteName)} | India\'s Fast Job Portal Network</p>
      <p>All Rights Reserved. Not affiliated with any government organization.</p>
      <p style="font-size:0.85rem; color:rgba(255,255,255,0.5); margin-top:10px;">
        Disclaimer: All job information is sourced from official notifications. Always verify from official sources before applying.
      </p>
    </div>
  </footer>

  <script src="/assets/js/app.js"></script>
  ${extraScripts}
</body>
</html>`;
}

export function escapeHTML(str) {
  return esc(str);
}

export function esc(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function generateMetaTags(title, description, canonical, ogImage = '') {
  const desc = description || 'Find latest government jobs, results, admit cards, answer keys, and syllabus on GJob.in - India\'s #1 Fast Job Portal for Sarkari Naukri.';
  const img = ogImage || 'https://gjob.in/assets/images/og-default.png';
  return `
    <meta name="description" content="${esc(desc)}">
    <meta name="keywords" content="sarkari result, sarkari naukri, government jobs, latest jobs, exam results, admit card, answer key, syllabus, SSC, UPSC, Railway, IBPS, Bank jobs, defence jobs, state govt jobs, rojgar, bharti, vacancy">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${img}">
    <meta property="og:site_name" content="GJob.in">
    <meta property="og:locale" content="en_IN">
    <meta property="article:publisher" content="https://facebook.com/gjob.in">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(desc)}">
    <meta name="twitter:image" content="${img}">
    <meta name="twitter:site" content="@gjob_in">
    <meta name="twitter:creator" content="@gjob_in">
  `;
}

export function generateJobSchema(post, env) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": post.title,
    "description": post.excerpt || (post.content ? post.content.replace(/<[^>]+>/g, '').substring(0, 200) : ''),
    "datePosted": post.created_at,
    "validThrough": post.last_date,
    "employmentType": "FULL_TIME",
    "hiringOrganization": {
      "@type": "Organization",
      "name": env.SITE_NAME,
      "sameAs": env.SITE_URL,
      "logo": env.SITE_URL + '/assets/images/icon-192.png'
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN",
        "addressRegion": "Uttar Pradesh"
      }
    },
    "applicantLocationRequirements": {
      "@type": "Country",
      "name": "India"
    },
    "educationRequirements": post.eligibility || '',
    "experienceRequirements": "Fresher",
    "industry": "Government",
    "occupationalCategory": "Government Jobs"
  });
}

export function generateFAQSchema(questions) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(q => ({
      "@type": "Question",
      "name": q.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer
      }
    }))
  });
}

export function generateOrganizationSchema(env) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": env.SITE_NAME,
    "url": env.SITE_URL,
    "logo": env.SITE_URL + '/assets/images/icon-192.png',
    "sameAs": [
      "https://twitter.com/gjob_in",
      "https://facebook.com/gjob.in",
      "https://instagram.com/gjob.in",
      "https://telegram.me/gjob_in",
      "https://youtube.com/@gjob_in"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "email": "contact@gjob.in",
      "availableLanguage": ["English", "Hindi"]
    }
  });
}
