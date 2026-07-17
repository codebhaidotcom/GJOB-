// Admin Posts CRUD with Pagination & Search

import { verifyAdmin } from '../../utils/auth.js';

export async function onRequest(context) {
  const { request, env } = context;

  if (!verifyAdmin(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  const status = url.searchParams.get('status');
  const search = url.searchParams.get('search');
  const limit = parseInt(url.searchParams.get('limit') || '20');
  const offset = parseInt(url.searchParams.get('offset') || '0');

  if (request.method === 'GET') {
    if (id) {
      const post = await env.DB.prepare(
        `SELECT p.*, c.name as category_name 
         FROM posts p LEFT JOIN categories c ON p.category_id = c.id 
         WHERE p.id = ?`
      ).bind(id).first();
      return new Response(JSON.stringify(post), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    let countSql = "SELECT COUNT(*) as count FROM posts";
    let sql = `SELECT p.*, c.name as category_name 
               FROM posts p LEFT JOIN categories c ON p.category_id = c.id`;
    let params = [];
    let conditions = [];

    if (status && status !== 'all') {
      if (status === 'trending') {
        conditions.push("p.is_trending = 1");
      } else {
        conditions.push("p.status = ?");
        params.push(status);
      }
    }

    if (search) {
      conditions.push("(p.title LIKE ? OR p.content LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    if (conditions.length > 0) {
      const whereClause = " WHERE " + conditions.join(" AND ");
      countSql += whereClause;
      sql += whereClause;
    }

    sql += " ORDER BY p.created_at DESC LIMIT ? OFFSET ?";

    const countResult = await env.DB.prepare(countSql).bind(...params).first();
    const postsResult = await env.DB.prepare(sql).bind(...params, limit, offset).all();

    return new Response(JSON.stringify({
      posts: postsResult.results,
      total: countResult.count,
      limit,
      offset
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (request.method === 'POST') {
    const body = await request.json();
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const result = await env.DB.prepare(
      `INSERT INTO posts (title, slug, category_id, content, excerpt, important_dates, 
        application_fee, age_limit, eligibility, official_link, apply_link, 
        notification_link, last_date, correction_last_date, exam_date, result_date,
        status, is_trending) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      body.title, slug, body.category_id, body.content || '', body.excerpt || '',
      body.important_dates || '', body.application_fee || '', body.age_limit || '',
      body.eligibility || '', body.official_link || '', body.apply_link || '',
      body.notification_link || '', body.last_date || null, body.correction_last_date || null,
      body.exam_date || null, body.result_date || null,
      body.status || 'published', body.is_trending || 0
    ).run();

    return new Response(JSON.stringify({ id: result.meta.last_row_id, slug, success: true }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (request.method === 'PUT') {
    const body = await request.json();

    await env.DB.prepare(
      `UPDATE posts SET 
        title = ?, category_id = ?, content = ?, excerpt = ?, important_dates = ?,
        application_fee = ?, age_limit = ?, eligibility = ?, official_link = ?,
        apply_link = ?, notification_link = ?, last_date = ?, correction_last_date = ?,
        exam_date = ?, result_date = ?, status = ?, is_trending = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    ).bind(
      body.title, body.category_id, body.content || '', body.excerpt || '',
      body.important_dates || '', body.application_fee || '', body.age_limit || '',
      body.eligibility || '', body.official_link || '', body.apply_link || '',
      body.notification_link || '', body.last_date || null, body.correction_last_date || null,
      body.exam_date || null, body.result_date || null,
      body.status || 'published', body.is_trending || 0, body.id
    ).run();

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (request.method === 'DELETE') {
    const id = url.searchParams.get('id');
    await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(id).run();
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response('Method not allowed', { status: 405 });
}
