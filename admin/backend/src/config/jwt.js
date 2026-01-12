const jwt = require('jsonwebtoken');

// Admin credentials (hardcoded for now - can be moved to database later)
const ADMIN_CREDENTIALS = {
  username: 'admin11',
  password: 'asdqwe123'
};

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '24h';

/**
 * Verify admin credentials
 * @param {String} username
 * @param {String} password
 * @returns {Boolean}
 */
const verifyCredentials = (username, password) => {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
};

/**
 * Generate JWT token
 * @param {Object} payload - Token payload
 * @returns {String} JWT token
 */
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

/**
 * Verify JWT token
 * @param {String} token
 * @returns {Object} Decoded token or null if invalid
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

module.exports = {
  ADMIN_CREDENTIALS,
  JWT_SECRET,
  JWT_EXPIRATION,
  verifyCredentials,
  generateToken,
  verifyToken
};
