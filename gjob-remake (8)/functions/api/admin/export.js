// Export All Data

import { verifyAdmin } from '../../utils/auth.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (!verifyAdmin(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const posts = await env.DB.prepare(
    `SELECT p.*, c.name as category_name 
     FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
     ORDER BY p.created_at DESC`
  ).all();

  const csv = [
    'ID,Title,Slug,Category,Status,Views,Last Date,Exam Date,Result Date,Created At',
    ...posts.results.map(p => 
      `${p.id},"${p.title}","${p.slug}","${p.category_name}","${p.status}",${p.views || 0},"${p.last_date || ''}","${p.exam_date || ''}","${p.result_date || ''}","${p.created_at}"`
    )
  ].join('\n');

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="gjob-export.csv"'
    }
  });
}
