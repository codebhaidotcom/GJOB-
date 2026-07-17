// SEO & Meta Tag Utilities

export function generateMetaTags(env, title, description, canonical, ogImage = '') {
  const desc = description || `${env.SITE_NAME} - Latest government jobs, results, admit cards.`;
  const img = ogImage || `${env.SITE_URL}/assets/images/og-default.png`;
  return `
    <title>${title}</title>
    <meta name="description" content="${desc}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${desc}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${img}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${desc}">
    <meta name="twitter:image" content="${img}">
    <link rel="canonical" href="${canonical}">
  `;
}

export function generateStructuredData(post, env) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": post.title,
    "description": post.excerpt || (post.content ? post.content.substring(0, 200) : ''),
    "datePosted": post.created_at,
    "validThrough": post.last_date,
    "hiringOrganization": {
      "@type": "Organization",
      "name": env.SITE_NAME,
      "sameAs": env.SITE_URL
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      }
    }
  };
}

export function generateBreadcrumbSchema(items, env) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}
