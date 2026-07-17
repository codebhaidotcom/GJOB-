// File Upload (stores in KV)

import { verifyAdmin } from '../../utils/auth.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!verifyAdmin(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!file) return new Response(JSON.stringify({ error: 'No file' }), { status: 400 });

  const key = `upload/${Date.now()}-${file.name}`;
  await env.CACHE.put(key, await file.arrayBuffer(), {
    metadata: { contentType: file.type }
  });

  return new Response(JSON.stringify({ url: `${env.SITE_URL}/${key}`, key }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
