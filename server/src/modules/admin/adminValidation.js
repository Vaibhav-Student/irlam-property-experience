const mongoose = require('mongoose');

function invalid(value) {
  if (!value || typeof value !== 'object') return false;
  return Object.entries(value).some(([key, child]) =>
    key.startsWith('$') || key.includes('.') ||
    ['__proto__', 'constructor', 'prototype'].includes(key) || invalid(child));
}

function validateRequest(req, res, next) {
  const reject = message => res.status(400).json({ success: false, message });
  if (req.method === 'POST' && !req.body && !req.is('multipart/form-data')) return reject('Request body required');
  if (invalid(req.body) || Array.isArray(req.body) || invalid(req.query) ||
      Object.values(req.query).some(v => typeof v !== 'string' || v.length > 200)) {
    return reject('Invalid request fields');
  }
  if (req.params.id && !mongoose.isObjectIdOrHexString(req.params.id)) return reject('Invalid record ID');
  for (const key of ['page', 'limit']) {
    const value = req.query[key];
    if (value !== undefined && (!/^[1-9][0-9]{0,6}$/.test(value) || (key === 'limit' && value > 100))) {
      return reject('Invalid pagination');
    }
  }
  const body = req.body || {};
  for (const key of ['isActive', 'isVerified']) {
    if (key in body && typeof body[key] !== 'boolean') return reject('Invalid account flag');
  }
  if (body.role !== undefined && !['customer', 'landlord', 'tenant', 'admin'].includes(body.role)) return reject('Invalid role');
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return reject('Invalid email');
  if (body.socialLinks && Object.values(body.socialLinks).some(v => v && !/^https?:\/\//i.test(v))) {
    return reject('Social links must use http or https');
  }
  if (!req.is('multipart/form-data') && req.method === 'PUT' && !Object.keys(body).length && !req.file && !req.files) return reject('Missing update fields');
  next();
}

module.exports = { validateRequest };
