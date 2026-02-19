const db = require('../config/database');
const { generateToken } = require('../utils/crypto');

async function createAuthToken(userId) {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const sql = `
    INSERT INTO auth_tokens (user_id, token, expires_at)
    VALUES ($1, $2, $3)
    RETURNING token, expires_at
  `;

  const { rows } = await db.query(sql, [userId, token, expiresAt]);
  return rows[0];
}

async function findValidToken(token) {
  const sql = `
    SELECT user_id, token, expires_at
    FROM auth_tokens
    WHERE token = $1
      AND expires_at > NOW()
  `;
  const { rows } = await db.query(sql, [token]);
  return rows[0];
}

async function deleteToken(token) {
  await db.query('DELETE FROM auth_tokens WHERE token = $1', [token]);
}

module.exports = {
  createAuthToken,
  findValidToken,
  deleteToken,
};