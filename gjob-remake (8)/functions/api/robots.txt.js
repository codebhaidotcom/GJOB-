// Robots.txt

export async function onRequest(context) {
  const { env } = context;
  return new Response(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin
Sitemap: ${env.SITE_URL}/sitemap.xml`, {
    headers: { 'Content-Type': 'text/plain' }
  });
}
