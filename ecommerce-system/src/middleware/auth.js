const { findValidToken, deleteToken } = require('../models/token.model');
const { findUserById } = require('../models/user.model');
const { error } = require('../utils/response');

async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return error(res, 'No token provided', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const tokenRecord = await findValidToken(token);
    if (!tokenRecord) {
      return error(res, 'Invalid or expired token', 401);
    }

    const user = await findUserById(tokenRecord.user_id);
    if (!user) {
      await deleteToken(token);
      return error(res, 'User no longer exists', 401);
    }

    req.currentUser = user;
    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    res.status(500).json({ message: 'Authentication error' });
  }
}

module.exports = { requireAuth };