const { active, reserve } = require('../bookings/availability');
const Viewing = require('../bookings/Viewing');
const Valuation = require('../bookings/Valuation');
const Enquiry = require('../bookings/Enquiry');
const asyncHandler = require('../../utils/asyncHandler');
const { paginate, listResponse } = require('./pagination');

/* ---------------- Admin: Viewings ---------------- */

const adminListViewings = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.property) filter.property = req.query.property;
  const [total, data] = await Promise.all([
    Viewing.countDocuments(filter),
    Viewing.find(filter)
      .sort({ preferredDate: 1, preferredTimeSlot: 1, _id: 1 })
      .skip(skip)
      .limit(limit)
      .populate('property', 'title address price')
      .populate('customer', 'name email phone'),
  ]);
  return listResponse(res, data, total, { page, limit });
});

const adminUpdateViewing = asyncHandler(async (req, res) => {
  const allowed = ['status', 'adminNotes', 'preferredDate', 'preferredTimeSlot', 'viewingType', 'notes'];
  const data = {};
  allowed.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });
  const current = await Viewing.findById(req.params.id);
  if (!current) return res.status(404).json({ success:false, message:'Viewing not found' });
  const original = current.preferredDate.toISOString().slice(0,10);
  const day = 'preferredDate' in data ? data.preferredDate : original;
  const time = 'preferredTimeSlot' in data ? data.preferredTimeSlot : current.preferredTimeSlot;
  const changed = day !== original || time !== current.preferredTimeSlot;
  const status = data.status ?? current.status;
  const update = { $set:data };
  if (!active.includes(status)) {
    update.$unset = {slotKey:1};
    delete data.preferredDate;
    delete data.preferredTimeSlot;
  } else if (changed || status !== current.status) {
    const preserve = !changed && active.includes(current.status);
    data.slotKey = await reserve(current.property, day, time, current._id, preserve);
    if (changed) update.$unset = {reminderDate:1};
  }
  const viewing = await Viewing.findOneAndUpdate({
    _id:current._id, status:current.status, preferredDate:current.preferredDate, preferredTimeSlot:current.preferredTimeSlot,
  }, update, {
    returnDocument: 'after',
    runValidators: true,
  })
    .populate('property', 'title address price')
    .populate('customer', 'name email phone');
  if (!viewing) return res.status(409).json({ success:false, message:'Viewing changed. Refresh and retry.' });
  if (["preferredDate","preferredTimeSlot","status"].some(field => field in data)) {
    require('../../utils/email').request('Viewing', viewing, 'updated');
  }
  return res.status(200).json({ success: true, message: 'Viewing updated', data: viewing });
});

const adminDeleteViewing = asyncHandler(async (req, res) => {
  const viewing = await Viewing.findByIdAndDelete(req.params.id);
  if (!viewing) return res.status(404).json({ success: false, message: 'Viewing not found' });
  return res.status(200).json({ success: true, message: 'Viewing deleted' });
});

/* ---------------- Admin: Valuations ---------------- */

const adminListValuations = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.valuationType) filter.valuationType = req.query.valuationType;
  const [total, data] = await Promise.all([
    Valuation.countDocuments(filter),
    Valuation.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .populate('customer', 'name email phone'),
  ]);
  return listResponse(res, data, total, { page, limit });
});

const adminUpdateValuation = asyncHandler(async (req, res) => {
  const allowed = [
    'status',
    'assignedAgent', 'estimatedMonthlyRent',
    'estimatedValueMin',
    'estimatedValueMax',
    'preferredDate',
    'notes',
    'propertyType',
    'bedrooms',
  ];
  const data = {};
  allowed.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });
  const amounts = ['estimatedValueMin', 'estimatedValueMax', 'estimatedMonthlyRent', 'bedrooms'];
  amounts.forEach((f) => {
    if (data[f] == null) return;
    data[f] = String(data[f]).trim() === '' ? null : Number(data[f]);
  });
  if (amounts.some(key =>
    data[key] != null && (!Number.isFinite(data[key]) || data[key] < 0))) {
    return res.status(400).json({success:false, message:'Enter non-negative estimates and bedroom counts.'});
  }
  const valuation = await Valuation.findById(req.params.id);
  if (valuation) {
    valuation.set(data);
    if (valuation.estimatedValueMin != null && valuation.estimatedValueMax != null &&
        valuation.estimatedValueMin > valuation.estimatedValueMax) {
      return res.status(400).json({ success: false, message: 'Minimum value exceeds maximum' });
    }
    await valuation.save();
    await valuation.populate('customer', 'name email phone');
  }
  if (!valuation) return res.status(404).json({ success: false, message: 'Valuation not found' });
  if (["preferredDate","estimatedValueMin","estimatedValueMax","estimatedMonthlyRent","status"].some(field => field in data)) {
    require('../../utils/email').request('Valuation', valuation, 'updated');
  }
  return res.status(200).json({ success: true, message: 'Valuation updated', data: valuation });
});

const adminDeleteValuation = asyncHandler(async (req, res) => {
  const valuation = await Valuation.findByIdAndDelete(req.params.id);
  if (!valuation) return res.status(404).json({ success: false, message: 'Valuation not found' });
  return res.status(200).json({ success: true, message: 'Valuation deleted' });
});

/* ---------------- Admin: Enquiries ---------------- */

const adminListEnquiries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.enquiryType) filter.enquiryType = req.query.enquiryType;
  const [total, data] = await Promise.all([
    Enquiry.countDocuments(filter),
    Enquiry.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .populate('property', 'title price address')
      .populate('customer', 'name email phone'),
  ]);
  return listResponse(res, data, total, { page, limit });
});

const adminUpdateEnquiry = asyncHandler(async (req, res) => {
  const allowed = ['status', 'adminReply', 'subject', 'message'];
  const data = {};
  allowed.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });
  if ('adminReply' in data) {
    if (typeof data.adminReply !== 'string') return res.status(400).json({success:false,message:'Enter a text reply.'});
    data.adminReply = data.adminReply.trim();
  }
  const current = await Enquiry.findById(req.params.id);
  if (!current) return res.status(404).json({success:false,message:'Enquiry not found'});
  if ((data.status ?? current.status) === 'Replied' && !(data.adminReply ?? current.adminReply)?.trim()) {
    return res.status(400).json({success:false,message:'Enter a reply before marking the enquiry as replied.'});
  }
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, data, {
    returnDocument: 'after',
    runValidators: true,
  }).populate('property', 'title price address');
  if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
  if (["status","adminReply"].some(field => field in data)) {
    require('../../utils/email').request('Enquiry', enquiry, 'updated');
  }
  return res.status(200).json({ success: true, message: 'Enquiry updated', data: enquiry });
});

const adminDeleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
  return res.status(200).json({ success: true, message: 'Enquiry deleted' });
});

const adminGetViewing = asyncHandler(async (req, res) => {
  const data = await Viewing.findById(req.params.id)
    .populate('customer', 'name email phone').populate('property', 'title price address');
  if (!data) return res.status(404).json({ success: false, message: 'Viewing not found' });
  return res.json({ success: true, data });
});

const adminGetValuation = asyncHandler(async (req, res) => {
  const data = await Valuation.findById(req.params.id)
    .populate('customer', 'name email phone');
  if (!data) return res.status(404).json({ success: false, message: 'Valuation not found' });
  return res.json({ success: true, data });
});

const adminGetEnquiry = asyncHandler(async (req, res) => {
  const data = await Enquiry.findById(req.params.id)
    .populate('customer', 'name email phone').populate('property', 'title price address');
  if (!data) return res.status(404).json({ success: false, message: 'Enquiry not found' });
  return res.json({ success: true, data });
});

module.exports = {
  adminGetEnquiry,
  adminGetValuation,
  adminGetViewing,
  adminListViewings,
  adminUpdateViewing,
  adminDeleteViewing,
  adminListValuations,
  adminUpdateValuation,
  adminDeleteValuation,
  adminListEnquiries,
  adminUpdateEnquiry,
  adminDeleteEnquiry,
};
