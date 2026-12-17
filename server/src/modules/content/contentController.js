const Content = require('./Content');
const asyncHandler = require('../../utils/asyncHandler');

const CONTENT_TYPES = ['area-guide', 'blog', 'faq', 'testimonial', 'team'];

// @desc    List published content of one type (area guides, blogs, FAQs...)
// @route   GET /api/content/:contentType
// @access  Public
const getContentByType = asyncHandler(async (req, res) => {
  const { contentType } = req.params;
  if (!CONTENT_TYPES.includes(contentType)) {
    return res.status(400).json({
      success: false,
      message: `Invalid content type. Use one of: ${CONTENT_TYPES.join(', ')}`,
    });
  }
  const filter = { contentType, isPublished: true };
  if (req.query.category) filter.category = req.query.category;

  const data = await Content.find(filter).sort({ order: 1, createdAt: -1 });
  return res.status(200).json({ success: true, count: data.length, data });
});

// @desc    Get one published item by slug
// @route   GET /api/content/slug/:slug
// @access  Public
const getContentBySlug = asyncHandler(async (req, res) => {
  const filter = { slug: req.params.slug, isPublished: true };
  if (req.query.contentType) filter.contentType = req.query.contentType;
  const content = await Content.findOne(filter);
  if (!content) {
    return res.status(404).json({ success: false, message: 'Content not found' });
  }
  return res.status(200).json({ success: true, data: content });
});

module.exports = { getContentByType, getContentBySlug, CONTENT_TYPES };



