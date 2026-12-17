const mongoose = require('mongoose');
const Enquiry = require('./Enquiry');
const Property = require('../properties/Property');
const asyncHandler = require('../../utils/asyncHandler');

// @desc    Send an enquiry (Contact / Property / Mortgage / Sell / Let ...)
// @route   POST /api/enquiries
// @access  Public / optionalAuth
const createEnquiry = asyncHandler(async (req, res) => {
  const requester = res.locals.staffEntry ? null : req.user;
  const body = req.body || {};
  if (body.property && !mongoose.isValidObjectId(body.property)) {
    return res.status(400).json({ success: false, message: 'Invalid property id' });
  }
  if (body.property) {
    const property = await Property.findById(body.property);
    if (!property || property.status === 'Draft') {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
  }

  const enquiry = await Enquiry.create({
    customer: requester ? requester._id : undefined,
    property: body.property || undefined,
    enquiryType: body.enquiryType || 'General',
    name: body.name || requester?.name,
    email: body.email || requester?.email,
    phone: body.phone || requester?.phone,
    subject: body.subject,
    message: body.message,
  });

  require('../../utils/email').request('Enquiry', enquiry, 'request received', undefined, true);
  return res.status(201).json({
    success: true,
    message: 'Enquiry sent successfully. We will reply shortly.',
    data: enquiry,
  });
});

// @desc    My enquiries
// @route   GET /api/enquiries/my
// @access  Private
const getMyEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({
    $or: [{ customer: req.user._id }, ...(req.user.isVerified ? [{ customer: null, email: req.user.email }] : [])],
  })
    .sort({ createdAt: -1 })
    .populate('property', 'title price address images');

  return res.status(200).json({ success: true, count: enquiries.length, data: enquiries });
});

module.exports = { createEnquiry, getMyEnquiries };



