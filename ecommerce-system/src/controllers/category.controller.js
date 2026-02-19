const db = require('../config/database');
const { success, error } = require('../utils/response');

const getAllCategories = async (req, res) => {
  try {
    const { rows } = await db.query(`
      SELECT id, name, slug, description, parent_id
      FROM categories
      ORDER BY name
    `);
    success(res, rows, 'Categories retrieved');
  } catch (err) {
    console.error(err);
    error(res, 'Failed to fetch categories', 500);
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query(
      'SELECT * FROM categories WHERE id = $1',
      [id]
    );

    if (rows.length === 0) {
      return error(res, 'Category not found', 404);
    }

    success(res, rows[0]);
  } catch (err) {
    error(res, 'Failed to fetch category', 500);
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, slug, description, parent_id } = req.body;

    if (!name || !slug) {
      return error(res, 'Name and slug are required', 400);
    }

    const sql = `
      INSERT INTO categories (name, slug, description, parent_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await db.query(sql, [name, slug, description || null, parent_id || null]);

    success(res, rows[0], 'Category created', 201);
  } catch (err) {
    if (err.code === '23505') {
      return error(res, 'Category with this name or slug already exists', 409);
    }
    error(res, 'Failed to create category', 500);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
};