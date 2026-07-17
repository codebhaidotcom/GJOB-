// Clear Cache API

import { verifyAdmin } from '../../utils/auth.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (!verifyAdmin(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  if (env.CACHE) {
    const list = await env.CACHE.list();
    for (const key of list.keys) {
      await env.CACHE.delete(key.name);
    }
  }

  return new Response(JSON.stringify({ success: true, message: 'Cache cleared' }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
