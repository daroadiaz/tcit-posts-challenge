import pool from '../db.js';

// Las columnas van en snake_case en la BD y se exponen en camelCase hacia la API.
const POST_FIELDS = 'id, name, description, created_at AS "createdAt"';

export async function findAll() {
  const { rows } = await pool.query(`SELECT ${POST_FIELDS} FROM posts ORDER BY id ASC`);
  return rows;
}

export async function create({ name, description }) {
  const { rows } = await pool.query(
    `INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING ${POST_FIELDS}`,
    [name, description],
  );
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(
    `DELETE FROM posts WHERE id = $1 RETURNING ${POST_FIELDS}`,
    [id],
  );
  return rows[0] ?? null;
}
