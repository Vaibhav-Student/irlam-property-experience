const mongoose = require('mongoose');
const User = require('../users/User');
const Property = require('../properties/Property');
const asyncHandler = require('../../utils/asyncHandler');
const { filesToPaths, singleFileToPath } = require('../../middleware/uploadMiddleware');
const { paginate, listResponse } = require('./pagination');

const Viewing = require('../bookings/Viewing');
const Enquiry = require('../bookings/Enquiry');

async function propertyFields(req, current) {
  const fields = ['title', 'description', 'price', 'priceFrequency', 'listingType', 'propertyType',
    'status', 'bedrooms', 'bathrooms', 'receptions', 'areaSqFt', 'depositAmount', 'epcRating',
    'tenure', 'address', 'agent', 'location', 'featured', 'features', 'landlord', 'availableFrom',
    'councilTaxBand', 'virtualTourUrl', 'images', 'floorPlan', 'parking', 'garden', 'category'];
  const data = Object.fromEntries(fields.filter(key => req.body[key] !== undefined)
    .map(key => [key, req.body[key]]));
  for (const field of ['address', 'agent', 'location']) {
    if (typeof data[field] === 'string') {
      try { data[field] = JSON.parse(data[field]); }
      catch { throw Object.assign(new Error('Invalid ' + field), { status: 400 }); }
    }
  }
  if (data.location != null) {
    const coords = data.location.coordinates;
    if (!Array.isArray(coords) || coords.length !== 2 || !coords.every(Number.isFinite) ||
        Math.abs(coords[0]) > 180 || Math.abs(coords[1]) > 90) {
      throw Object.assign(new Error('Invalid property longitude or latitude.'), {status:400});
    }
  } else if (data.location === null) {
    data.location = undefined;
  }
  for (const field of ['features', 'images']) {
    if (typeof data[field] === 'string') {
      data[field] = data[field].split(',').map(item => item.trim()).filter(Boolean);
    }
  }
  if (data.category && data.category !== current?.category &&
      !await require('../content/Settings').exists({ categories: data.category })) {
    throw Object.assign(new Error('Select an existing property category'), { status: 400 });
  }
  if (data.landlord === '') data.landlord = null;
  if (data.landlord && (!mongoose.isObjectIdOrHexString(data.landlord) ||
      !await User.exists({ _id: data.landlord, role: 'landlord' }))) {
    throw Object.assign(new Error('Invalid landlord'), { status: 400 });
  }
  const uploads = filesToPaths(req.files, 'images');
  const remove = new Set([req.body.imagesToRemove].flat().filter(Boolean));
  if (uploads.length || remove.size) {
    data.images = [...(data.images || current?.images || []).filter(url => !remove.has(url)), ...uploads];
  }
  const floorPlan = singleFileToPath(req.files?.floorPlan?.[0]);
  if (floorPlan) data.floorPlan = floorPlan;
  return data;
}

/* ---------------- Admin: Properties CRUD ---------------- */

// @desc    List all properties (including drafts)
// @route   GET /api/admin/properties
const adminListProperties = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.listingType) filter.listingType = req.query.listingType;
  if (req.query.propertyType) filter.propertyType = req.query.propertyType;
  if (req.query.featured !== undefined) filter.featured = req.query.featured === 'true';

  const [total, data] = await Promise.all([
    Property.countDocuments(filter),
    Property.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .populate('landlord', 'name email phone'),
  ]);
  return listResponse(res, data, total, { page, limit });
});

// @desc    Create a property (with image/floor-plan upload)
// @route   POST /api/admin/properties
const adminCreateProperty = asyncHandler(async (req, res) => {
  const data = await propertyFields(req);
  if (['Sold', 'Rented'].includes(data.status)) data.completedAt = new Date();
  const property = await Property.create(data);
  require('../../utils/emailAlerts').listing(property);
  return res.status(201).json({ success: true, message: 'Property created', data: property });
});

// @desc    Get one property (admin view)
// @route   GET /api/admin/properties/:id
const adminGetProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id).populate('landlord', 'name email phone');
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  return res.status(200).json({ success: true, data: property });
});

// @desc    Update a property (with optional image upload)
// @route   PUT /api/admin/properties/:id
const adminUpdateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (property) {
    const changes = await propertyFields(req, property);
    if (changes.status && changes.status !== property.status) {
      property.completedAt = ['Sold', 'Rented'].includes(changes.status) ? new Date() : undefined;
    }
    const previous = { status:property.status, price:property.price };
    property.set(changes);
    await property.save();
    require('../../utils/emailAlerts').listing(property, previous);
    await property.populate('landlord', 'name email phone');
  }
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  return res.status(200).json({ success: true, message: 'Property updated', data: property });
});

// @desc    Delete a property
// @route   DELETE /api/admin/properties/:id
const adminDeleteProperty = asyncHandler(async (req, res) => {
  if (await Viewing.exists({ property: req.params.id }) || await Enquiry.exists({ property: req.params.id })) {
    return res.status(409).json({ success: false, message: 'This property has linked requests. Save it as Draft instead.' });
  }
  const property = await Property.findByIdAndDelete(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  // Keep orphaned references tidy.
  await User.updateMany(
    { savedProperties: property._id },
    { $pull: { savedProperties: property._id } }
  );
  return res.status(200).json({ success: true, message: 'Property deleted' });
});

module.exports = {
  adminListProperties,
  adminCreateProperty,
  adminGetProperty,
  adminUpdateProperty,
  adminDeleteProperty,
};
