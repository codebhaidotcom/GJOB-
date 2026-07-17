// Sitemap XML

export async function onRequest(context) {
  const { env } = context;

  const categories = await env.DB.prepare('SELECT slug FROM categories').all();
  const posts = await env.DB.prepare(
    "SELECT slug, updated_at FROM posts WHERE status = 'published'"
  ).all();

  const urls = [
    `<url><loc>${env.SITE_URL}/</loc><priority>1.0</priority></url>`,
    `<url><loc>${env.SITE_URL}/jobs/</loc><priority>0.9</priority></url>`,
    `<url><loc>${env.SITE_URL}/results/</loc><priority>0.9</priority></url>`,
    `<url><loc>${env.SITE_URL}/admit-card/</loc><priority>0.9</priority></url>`,
    `<url><loc>${env.SITE_URL}/answer-key/</loc><priority>0.9</priority></url>`,
    `<url><loc>${env.SITE_URL}/syllabus/</loc><priority>0.9</priority></url>`,
    `<url><loc>${env.SITE_URL}/search/</loc><priority>0.5</priority></url>`,
    `<url><loc>${env.SITE_URL}/contact</loc><priority>0.3</priority></url>`,
    `<url><loc>${env.SITE_URL}/about</loc><priority>0.3</priority></url>`,
    `<url><loc>${env.SITE_URL}/privacy</loc><priority>0.3</priority></url>`,
    `<url><loc>${env.SITE_URL}/disclaimer</loc><priority>0.3</priority></url>`,
    ...categories.results.map(c => 
      `<url><loc>${env.SITE_URL}/category/${c.slug}/</loc><priority>0.8</priority></url>`
    ),
    ...posts.results.map(p => 
      `<url><loc>${env.SITE_URL}/jobs/${p.slug}/</loc><lastmod>${p.updated_at ? p.updated_at.split('T')[0] : ''}</lastmod><priority>0.7</priority></url>`
    )
  ].join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls}
</urlset>`;

  return new Response(sitemap, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
