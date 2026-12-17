const jwt = require('jsonwebtoken');

/** Sign a 30-day JWT for a user id. */
module.exports = function generateToken(userId, version = 0) {
  return jwt.sign({ id: userId, version }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};
