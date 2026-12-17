const Content = require('../content/Content');
const Settings = require('../content/Settings');
const asyncHandler = require('../../utils/asyncHandler');
const { singleFileToPath } = require('../../middleware/uploadMiddleware');
const { paginate, listResponse } = require('./pagination');

/* ---------------- Admin: Content CMS ---------------- */

function normaliseContentBody(body) {
  const fields = ['title', 'contentType', 'category', 'summary', 'body', 'coverImage', 'rating',
    'authorOrRole', 'highlights', 'order', 'isPublished'];
  const data = Object.fromEntries(fields.filter(key => body[key] !== undefined).map(key => [key, body[key]]));
  if (data.isPublished !== undefined) {
    data.isPublished = data.isPublished === true || data.isPublished === 'true';
  }
  if (data.order !== undefined && data.order !== '') data.order = Number(data.order);
  if (data.rating !== undefined && data.rating !== '') data.rating = Number(data.rating);
  if (data.highlights && typeof data.highlights === 'string') {
    data.highlights = data.highlights.split(',').map((s) => s.trim()).filter(Boolean);
  }
  return data;
}

const adminListContent = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.contentType) filter.contentType = req.query.contentType;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.isPublished !== undefined) filter.isPublished = req.query.isPublished === 'true';
  const [total, data] = await Promise.all([
    Content.countDocuments(filter),
    Content.find(filter).sort({ order: 1, createdAt: -1, _id: -1 }).skip(skip).limit(limit),
  ]);
  return listResponse(res, data, total, { page, limit });
});

const adminCreateContent = asyncHandler(async (req, res) => {
  const data = normaliseContentBody(req.body || {});
  const cover = singleFileToPath(req.file);
  if (cover) data.coverImage = cover;
  if (typeof data.title === 'string' && await Content.exists({ contentType: data.contentType, title: data.title.trim() })) {
    return res.status(409).json({ success: false, message: 'This title already exists in this section.' });
  }
  const content = await Content.create(data);
  require('../../utils/emailAlerts').newsletter(content);
  return res.status(201).json({ success: true, message: 'Content created', data: content });
});

const adminGetContent = asyncHandler(async (req, res) => {
  const content = await Content.findById(req.params.id);
  if (!content) return res.status(404).json({ success: false, message: 'Content not found' });
  return res.status(200).json({ success: true, data: content });
});

const adminUpdateContent = asyncHandler(async (req, res) => {
  const data = normaliseContentBody(req.body || {});
  const cover = singleFileToPath(req.file);
  if (cover) data.coverImage = cover;
  const current = await Content.findById(req.params.id);
  if (!current) return res.status(404).json({ success: false, message: 'Content not found' });
  if (data.contentType && data.contentType !== current.contentType) {
    return res.status(400).json({ success: false, message: 'Content type cannot change.' });
  }
  if (typeof data.title === 'string' && data.title.trim() !== current.title &&
      await Content.exists({ contentType: current.contentType, title: data.title.trim(), _id: { $ne: current._id } })) {
    return res.status(409).json({ success: false, message: 'This title already exists in this section.' });
  }
  const content = await Content.findByIdAndUpdate(req.params.id, data, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!content) return res.status(404).json({ success: false, message: 'Content not found' });
  if (!current.isPublished) require('../../utils/emailAlerts').newsletter(content);
  return res.status(200).json({ success: true, message: 'Content updated', data: content });
});

const adminDeleteContent = asyncHandler(async (req, res) => {
  const content = await Content.findByIdAndDelete(req.params.id);
  if (!content) return res.status(404).json({ success: false, message: 'Content not found' });
  return res.status(200).json({ success: true, message: 'Content deleted' });
});

/* ---------------- Admin: Settings (singleton) ---------------- */

async function getOrCreateSettings() {
  return await Settings.findOne() || new Settings({ _id: '000000000000000000000001' });
}

const adminGetSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();
  return res.status(200).json({ success: true, data: settings });
});

const adminUpdateSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();
  const allowed = [
    'homeAction', 'homeTitle', 'homeIntro', 'aboutIntro', 'aboutMission', 'aboutVision', 'privacyPolicy', 'termsConditions', 'categories',
    'agencyName',
    'branchAddress',
    'phone',
    'email',
    'whatsappNumber',
    'openingHours',
    'socialLinks',
    'cookieBannerText',
  ];
  const data = {};
  allowed.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });
  if (data.categories !== undefined) {
    if (!Array.isArray(data.categories) || data.categories.some(v => typeof v !== 'string' || !v.trim()) ||
        new Set(data.categories.map(v => v.trim().toLowerCase())).size !== data.categories.length) {
      return res.status(400).json({ success: false, message: 'Enter distinct category names' });
    }
    const removed = settings.categories.filter(v => !data.categories.includes(v));
    if (removed.length && await require('../properties/Property').exists({ category: { $in: removed } })) {
      return res.status(409).json({ success: false, message: 'Reassign properties before removing a category' });
    }
  }
  const updated = await Settings.findByIdAndUpdate(settings._id, data, {
    upsert: true,
    returnDocument: 'after',
    runValidators: true,
  });
  return res.status(200).json({ success: true, message: 'Settings updated', data: updated });
});

module.exports = {
  adminListContent,
  adminCreateContent,
  adminGetContent,
  adminUpdateContent,
  adminDeleteContent,
  adminGetSettings,
  adminUpdateSettings,
};
