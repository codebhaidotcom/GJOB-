// Admin Authentication

import { generateToken } from '../../utils/auth.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  const { key } = await request.json();

  if (key !== env.ADMIN_KEY) {
    return new Response(JSON.stringify({ error: 'Invalid key' }), { status: 401 });
  }

  const token = generateToken(env);

  return new Response(JSON.stringify({ token, success: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
