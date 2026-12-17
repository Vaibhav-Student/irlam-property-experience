const jwt = require('jsonwebtoken');
const User = require('../modules/users/User');

const JWT_SECRET = () => process.env.JWT_SECRET;

/** Require a valid Bearer JWT; attaches the user to req.user. */
async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorised, no token provided' });
    }
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET());
    const user = await User.findById(decoded.id);
    if (!user || user.isActive === false || (decoded.version ?? 0) !== user.sessionVersion) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorised, user not found or inactive' });
    }
    req.user = user;
    return next();
  } catch (error) {
    if (!(error instanceof jwt.JsonWebTokenError)) return next(error);
    return res
      .status(401)
      .json({ success: false, message: 'Not authorised, token invalid or expired' });
  }
}

// A submission with credentials must remain associated with its account.
function guestOrAuthenticated(req, res, next) {
  if (!req.headers.authorization) return next();
  return protect(req, res, next);
}

/** Attach req.user when a valid token is present, but never fail guests. */
async function optionalAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (header.startsWith('Bearer ')) {
      const token = header.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET());
      const user = await User.findById(decoded.id);
      if (user && user.isActive !== false && (decoded.version ?? 0) === user.sessionVersion) req.user = user;
    }
  } catch (error) {
    if (!(error instanceof jwt.JsonWebTokenError)) return next(error);
  }
  return next();
}

/** Must run after protect: only agency admins may pass. */
function adminOnly(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();
  return res
    .status(403)
    .json({ success: false, message: 'Access denied: admin privileges required' });
}

module.exports = { protect, guestOrAuthenticated, optionalAuth, adminOnly };
