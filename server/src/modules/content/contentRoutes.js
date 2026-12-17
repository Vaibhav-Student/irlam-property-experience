const express = require('express');
const { getContentByType, getContentBySlug } = require('./contentController');

const router = express.Router();

// Slug route first so "slug" is never captured as a contentType.
router.get('/settings', async (req, res) => {
  const settings = await require('./Settings').findOne().select('-_id -__v -createdAt -updatedAt');
  res.json({ success: true, data: settings || {} });
});
router.get('/slug/:slug', getContentBySlug);
router.get('/:contentType', getContentByType);

module.exports = router;


