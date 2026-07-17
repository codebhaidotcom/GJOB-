// Database Query Utility

export async function query(db, sql, params) {
  const stmt = db.prepare(sql);
  return params ? stmt.bind(...params).all() : stmt.all();
}

export async function first(db, sql, params) {
  const stmt = db.prepare(sql);
  return params ? stmt.bind(...params).first() : stmt.first();
}

export async function run(db, sql, params) {
  const stmt = db.prepare(sql);
  return params ? stmt.bind(...params).run() : stmt.run();
}
