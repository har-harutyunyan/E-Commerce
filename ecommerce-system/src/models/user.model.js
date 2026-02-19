const db = require('../config/database');
const bcrypt = require('bcryptjs');

async function createUser(email, password, firstName = '', lastName = '') {
  const hashed = await bcrypt.hash(password, 10);
  const text = `
    INSERT INTO users (email, password_hash, first_name, last_name)
    VALUES ($1, $2, $3, $4)
    RETURNING id, email, first_name, last_name
  `;
  const { rows } = await db.query(text, [email, hashed, firstName, lastName]);
  return rows[0];
}

async function findUserByEmail(email) {
  const { rows } = await db.query(
    'SELECT id, email, password_hash, first_name, last_name FROM users WHERE email = $1',
    [email]
  );
  return rows[0];
}

async function findUserById(id) {
  const { rows } = await db.query(
    'SELECT id, email, first_name, last_name FROM users WHERE id = $1',
    [id]
  );
  return rows[0];
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};