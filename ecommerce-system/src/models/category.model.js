const db = require('../config/database');

const findAll = async () => {
  const { rows } = await db.query(`
    SELECT id, name, slug, description, parent_id, created_at
    FROM categories
    ORDER BY name
  `);
  return rows;
};

const findById = async (id) => {
  const { rows } = await db.query(
    'SELECT * FROM categories WHERE id = $1',
    [id]
  );
  return rows[0] || null;
};

const create = async ({ name, slug, description, parent_id }) => {
  const sql = `
    INSERT INTO categories (name, slug, description, parent_id)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const { rows } = await db.query(sql, [
    name,
    slug,
    description || null,
    parent_id || null
  ]);
  return rows[0];
};

module.exports = {
  findAll,
  findById,
  create,
};