// KV Cache Utilities

export async function getCached(env, key) {
  if (!env.CACHE) return null;
  try { return await env.CACHE.get(key); } catch { return null; }
}

export async function setCached(env, key, value, ttl = 300) {
  if (!env.CACHE) return;
  try { await env.CACHE.put(key, value, { expirationTtl: ttl }); } catch {}
}

export async function deleteCached(env, key) {
  if (!env.CACHE) return;
  try { await env.CACHE.delete(key); } catch {}
}
