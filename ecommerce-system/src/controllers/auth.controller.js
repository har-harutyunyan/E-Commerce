const bcrypt = require('bcryptjs');
const userModel = require('../models/user.model');
const tokenModel = require('../models/token.model');
const { success, error } = require('../utils/response');

const register = async (req, res) => {
  try {
    const { email, password, name, firstName: bodyFirstName, lastName: bodyLastName } = req.body;

    if (!email || !password) {
      return error(res, 'Email and password are required', 400);
    }

    if (await userModel.findUserByEmail(email)) {
      return error(res, 'Email already registered', 409);
    }

    let firstName = bodyFirstName || '';
    let lastName = bodyLastName || '';
    
    if (!firstName && !lastName && name) {
      const parts = name.trim().split(/\s+/);
      firstName = parts[0];
      lastName = parts.slice(1).join(' ');
    }

    const user = await userModel.createUser(email, password, firstName, lastName);
    const tokenData = await tokenModel.createAuthToken(user.id);

    success(res, {
      user: { 
        id: user.id, 
        email: user.email,
        name: `${user.first_name} ${user.last_name}`.trim() || user.email.split('@')[0]
      },
      token: tokenData.token,
    }, 'Registered successfully', 201);
  } catch (err) {
    console.error('Registration error:', err);
    error(res, 'Registration failed', 500);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findUserByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return error(res, 'Invalid credentials', 401);
    }

    const tokenData = await tokenModel.createAuthToken(user.id);

    success(res, {
      user: { 
        id: user.id, 
        email: user.email,
        name: `${user.first_name} ${user.last_name}`.trim() || user.email.split('@')[0]
      },
      token: tokenData.token,
    }, 'Login successful');
  } catch (err) {
    error(res, 'Login failed', 500);
  }
};

const logout = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token) await tokenModel.deleteToken(token);
    success(res, null, 'Logged out');
  } catch (err) {
    error(res, 'Logout failed', 500);
  }
};

module.exports = { register, login, logout };