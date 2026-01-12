const { verifyUserToken } = require('../config/userJwt');

/**
 * Middleware to authenticate user JWT tokens
 */
const authenticateUser = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization header is missing'
      });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        error: 'Token is missing'
      });
    }

    const decoded = verifyUserToken(token);

    if (!decoded) {
      return res.status(401).json({
        error: 'Invalid or expired token'
      });
    }

    // Attach decoded token to request
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(500).json({
      error: 'Authentication error'
    });
  }
};

module.exports = { authenticateUser };
