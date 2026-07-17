// RSS Feed

import { escapeXml } from '../utils/sanitizer.js';

export async function onRequest(context) {
  const { env } = context;
  const posts = await env.DB.prepare(
    `SELECT p.*, c.name as category_name 
     FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
     WHERE p.status = 'published' 
     ORDER BY p.created_at DESC LIMIT 50`
  ).all();

  const items = posts.results.map(post => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${env.SITE_URL}/jobs/${post.slug}/</link>
      <guid>${env.SITE_URL}/jobs/${post.slug}/</guid>
      <pubDate>${new Date(post.created_at).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt || (post.content ? post.content.substring(0, 200) : ''))}</description>
      <category>${escapeXml(post.category_name)}</category>
    </item>
  `).join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${env.SITE_NAME}</title>
    <link>${env.SITE_URL}</link>
    <description>Latest Government Jobs, Results, Admit Cards</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${env.SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
