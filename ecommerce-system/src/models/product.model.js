const db = require('../config/database');

const findAll = async (limit = 50, offset = 0) => {
  const sql = `
    SELECT p.id, p.name, p.slug, p.price, p.discount_price, p.description, p.image_url AS image,
           c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    ORDER BY p.created_at DESC
    LIMIT $1 OFFSET $2
  `;
  const { rows } = await db.query(sql, [limit, offset]);
  return rows;
};

const findById = async (id) => {
  const { rows } = await db.query(
    `SELECT p.*, c.name AS category_name
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.id = $1`,
    [id]
  );
  return rows[0] || null;
};

const create = async ({ name, slug, description, price, discount_price, stock_quantity, category_id }) => {
  const sql = `
    INSERT INTO products (
      name, slug, description, price, discount_price, stock_quantity, category_id
    ) VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const values = [
    name,
    slug,
    description || null,
    price,
    discount_price || null,
    stock_quantity || 0,
    category_id || null
  ];

  const { rows } = await db.query(sql, values);
  return rows[0];
};

module.exports = {
  findAll,
  findById,
  create,
};