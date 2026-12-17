const { validDay } = require('./bookingTime');
const Valuation = require('./Valuation');
const asyncHandler = require('../../utils/asyncHandler');

// @desc    Request a valuation (logged-in or guest)
// @route   POST /api/valuations
// @access  Public / optionalAuth
const createValuation = asyncHandler(async (req, res) => {
  const requester = res.locals.staffEntry ? null : req.user;
  const body = req.body || {};
  if (body.preferredDate) {
    if (!validDay(body.preferredDate)) {
      return res.status(400).json({success:false,message:'Choose today or a future date.'});
    }
  }
  const valuation = await Valuation.create({
    customer: requester ? requester._id : undefined,
    ownerName: body.ownerName || body.name || requester?.name,
    email: body.email || requester?.email,
    phone: body.phone || requester?.phone,
    address: body.address,
    postcode: body.postcode,
    valuationType: body.valuationType,
    propertyType: body.propertyType,
    bedrooms: body.bedrooms,
    preferredDate: body.preferredDate,
    notes: body.notes,
  });
  require('../../utils/email').request('Valuation', valuation, 'request received', undefined, true);
  return res.status(201).json({
    success: true,
    message: 'Valuation requested successfully. Our local specialists will be in touch.',
    data: valuation,
  });
});

// @desc    My valuation requests
// @route   GET /api/valuations/my
// @access  Private
const getMyValuations = asyncHandler(async (req, res) => {
  const valuations = await Valuation.find({
    $or: [{ customer: req.user._id }, ...(req.user.isVerified ? [{ customer: null, email: req.user.email }] : [])],
  }).sort({ createdAt: -1 });
  return res.status(200).json({ success: true, count: valuations.length, data: valuations });
});

module.exports = { createValuation, getMyValuations };



