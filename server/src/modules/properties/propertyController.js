const mongoose = require('mongoose');
const Property = require('./Property');
const asyncHandler = require('../../utils/asyncHandler');

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function parseSort(sort) {
  switch (sort) {
    case 'price-asc':
    case 'price':
    case '-price':
      return sort === '-price' ? { price: -1 } : { price: 1 };
    case 'price-desc':
      return { price: -1 };
    case 'newest':
    case '-createdAt':
      return { createdAt: -1 };
    case 'oldest':
      return { createdAt: 1 };
    case 'beds-desc':
    case 'bedrooms':
      return { bedrooms: -1 };
    case 'views':
      return { viewsCount: -1 };
    default:
      return { featured: -1, createdAt: -1 };
  }
}

function buildPublicFilter(query) {
  const filter = {};
  // Public listings exclude drafts and completed sales/lets by default.
  if (typeof query.status === 'string') filter.status = { $eq: query.status, $ne: 'Draft' };
  else filter.status = { $nin: ['Draft', 'Sold', 'Rented'] };

  if (query.mode === 'Buy') filter.listingType = 'residential-sale';
  else if (query.mode === 'Rent') filter.listingType = 'residential-rent';
  else if (query.mode === 'Commercial') filter.listingType = { $in: ['commercial-rent','commercial-sale'] };
  else if (query.listingType) filter.listingType = query.listingType;
  else if (query.propertyType === 'commercial') filter.listingType = { $in: ['commercial-rent','commercial-sale'] };
  if (query.propertyType && !['all', 'commercial'].includes(query.propertyType)) {
    filter.propertyType = new RegExp('^' + escapeRegex(query.propertyType) + '$', 'i');
  }
  const area = typeof query.area === 'string' ? query.area.trim() : '';
  if (area) {
    const name = area.split(/\s+/).map(escapeRegex).join('\\s+');
    // Guide links match whole locality names, including "Irlam, Manchester".
    const pattern = new RegExp(query.exactArea === '1' ? '(?:^|,)\\s*' + name + '\\s*(?:,|$)' : name, 'i');
    filter.$or = [{ 'address.area':pattern }, { 'address.city':pattern }];
  }
  if (query.postcode) filter['address.postcode'] = new RegExp(`^${escapeRegex(query.postcode)}`, 'i');
  if (query.epc) filter.epcRating = query.epc;
  if (query.tenure) filter.tenure = query.tenure;
  if (query.featured === 'true' || query.featured === true) filter.featured = true;

  if (query.beds) filter.bedrooms = { $gte: Number(query.beds) };
  if (query.baths) filter.bathrooms = { $gte: Number(query.baths) };

  if (query.minSqFt || query.maxSqFt) {
    filter.areaSqFt = {};
    if (query.minSqFt) filter.areaSqFt.$gte = Number(query.minSqFt);
    if (query.maxSqFt) filter.areaSqFt.$lte = Number(query.maxSqFt);
  }

  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }

  const terms = String(query.keyword || '').trim().split(/[\s,]+/).filter(Boolean);
  if (terms.length) {
    const fields = ['title','description','address.street','address.area','address.city',
      'address.postcode','features','propertyType','category'];
    filter.$and = terms.map(term => {
      const pattern = new RegExp(escapeRegex(term),'i');
      return { $or: fields.map(field => ({[field]:pattern})) };
    });
  }
  return filter;
}

// @desc    List properties with filtering, nearby search, sorting + pagination
// @route   GET /api/properties
// @access  Public
const getProperties = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 12));
  const skip = (page - 1) * limit;

  for (const key of ['minPrice','maxPrice','minSqFt','maxSqFt','beds','baths']) {
    const value = req.query[key];
    if (value === undefined || value === '') continue;
    if (typeof value !== 'string' || !value.trim() || !Number.isSafeInteger(Number(value)) || Number(value) < 0) {
      return res.status(400).json({success:false,message:'Price, floor area and room filters must be non-negative whole numbers.'});
    }
  }
  if (req.query.minSqFt && req.query.maxSqFt && Number(req.query.minSqFt) > Number(req.query.maxSqFt)) {
    return res.status(400).json({success:false,message:'Minimum floor area cannot exceed maximum floor area.'});
  }
  if (req.query.minPrice && req.query.maxPrice && Number(req.query.minPrice) > Number(req.query.maxPrice)) {
    return res.status(400).json({success:false,message:'Minimum price cannot exceed maximum price.'});
  }
  const filter = buildPublicFilter(req.query);
  let query = Property.find(filter);

  const countFilter = { ...filter };
  if (req.query.lat !== undefined || req.query.lng !== undefined || req.query.radiusKm !== undefined) {
    const {lat,lng,radiusKm='5'} = req.query;
    const center = [Number(lng),Number(lat)];
    if ([lat,lng,radiusKm].some(v => typeof v !== 'string' || !v.trim() || !Number.isFinite(Number(v))) ||
        Math.abs(center[0]) > 180 || Math.abs(center[1]) > 90 || Number(radiusKm) < 0.1 || Number(radiusKm) > 20000) {
      return res.status(400).json({success:false,message:'Enter valid coordinates and a radius between 0.1 and 20,000 km.'});
    }
    const meters = Number(radiusKm) * 1000;
    query = Property.find({...filter, 'location.coordinates': {
      $near: { $geometry:{type:'Point',coordinates:center}, $maxDistance:meters }
    }});
    countFilter['location.coordinates'] = { $geoWithin:{ $centerSphere:[center,meters / 6378100] } };
  } else {
    // Give tied listings a stable order across pages.
    query = query.sort({ ...parseSort(req.query.sort), _id: -1 });
  }

  const [total, properties] = await Promise.all([
    Property.countDocuments(countFilter),
    query.skip(skip).limit(limit).populate('landlord', 'name'),
  ]);

  return res.status(200).json({
    success: true,
    count: properties.length,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
    data: properties,
  });
});

// Return only locality names from public inventory, never street addresses.
const getListingAreas = asyncHandler(async (req,res) => {
  const rows = await Property.aggregate([
    { $match: buildPublicFilter({}) },
    { $project: { area: { $trim: { input: { $ifNull: ['$address.area',''] } } }, city:'$address.city' } },
    { $group: { _id: { $cond: [{ $eq:['$area',''] }, '$city', '$area'] } } },
  ]);
  const names = new Map();
  for (const row of rows) {
    const name = row._id?.trim();
    if (name) names.set(name.toLowerCase(),name);
  }
  const data = [...names.values()].sort((a,b)=>a.localeCompare(b));
  res.json({success:true,count:data.length,data});
});

// @desc    Live counts per listingType (Home Page category cards)
// @route   GET /api/properties/counts
// @access  Public
const getPropertyCounts = asyncHandler(async (req, res) => {
  const counts = await Property.aggregate([
    { $match: { status: { $nin: ['Draft','Sold','Rented'] } } },
    { $group: { _id: '$listingType', count: { $sum: 1 } } },
  ]);
  const data = {
    'residential-sale': 0,
    'residential-rent': 0,
    'commercial-sale': 0,
    'commercial-rent': 0,
    total: 0,
  };
  counts.forEach(({ _id, count }) => {
    if (_id in data) data[_id] = count;
    data.total += count;
  });
  return res.status(200).json({ success: true, data });
});

// @desc    Compare up to 4 properties side-by-side
// @route   GET /api/properties/compare?ids=id1,id2,id3
// @access  Public
const compareProperties = asyncHandler(async (req, res) => {
  const ids = String(req.query.ids || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  if (!ids.length) {
    return res.status(400).json({ success: false, message: 'Provide property ids: ?ids=id1,id2,id3' });
  }
  const valid = ids.filter((id) => mongoose.isValidObjectId(id));
  const found = await Property.find({ _id: { $in: valid }, status: { $ne: 'Draft' } });
  const byId = new Map(found.map((p) => [String(p._id), p]));
  const data = valid.map((id) => byId.get(id)).filter(Boolean);
  return res.status(200).json({ success: true, count: data.length, data });
});

// @desc    Get one property by id or slug; increments views, returns similar
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = asyncHandler(async (req, res) => {
  const identifier = req.params.id;
  const query = mongoose.isValidObjectId(identifier)
    ? { _id: identifier }
    : { slug: identifier };

  const property = await Property.findOneAndUpdate(
    { ...query, status: { $ne: 'Draft' } },
    { $inc: { viewsCount: 1 } },
    { returnDocument: 'after' }
  ).populate('landlord', 'name');

  if (!property) {
    return res.status(404).json({ success: false, message: 'Property not found' });
  }

  const similar = await Property.find({
    _id: { $ne: property._id },
    status: { $nin: ['Draft', 'Sold', 'Rented'] },
    $or: [
      { listingType: property.listingType, propertyType: property.propertyType },
      { listingType: property.listingType, 'address.area': property.address?.area },
      { 'address.area': property.address?.area },
    ],
  })
    .sort({ featured: -1, viewsCount: -1 })
    .limit(3);

  return res.status(200).json({ success: true, data: property, similar });
});

module.exports = { getListingAreas, getProperties, getPropertyCounts, compareProperties, getPropertyById };



