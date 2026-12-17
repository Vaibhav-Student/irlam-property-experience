const { schedule, reserve } = require('./availability');
const mongoose = require('mongoose');
const Viewing = require('./Viewing');
const asyncHandler = require('../../utils/asyncHandler');

const availability = asyncHandler(async (req,res) => {
  const { slots, closed } = await schedule(req.query.property, req.query.date);
  res.set('Cache-Control','no-store').json({success:true,data:{slots,closed}});
});

// @desc    Book a viewing (logged-in or guest)
// @route   POST /api/viewings
// @access  Public / optionalAuth
const createViewing = asyncHandler(async (req, res) => {
  const requester = res.locals.staffEntry ? null : req.user;
  const { property, preferredDate, preferredTimeSlot, viewingType, notes, guestDetails } = req.body || {};
  if (!property || !preferredDate || !preferredTimeSlot) {
    return res.status(400).json({
      success: false,
      message: 'Property, preferred date and time slot are required',
    });
  }
  if (!mongoose.isValidObjectId(property)) {
    return res.status(400).json({ success: false, message: 'Invalid property id' });
  }
  if (!requester && !['name','email','phone'].every(key =>
    typeof guestDetails?.[key] === 'string' && guestDetails[key].trim()
  )) {
    return res.status(400).json({
      success: false,
      message: 'Guest bookings must include guestDetails (name, email, phone)',
    });
  }

  const slotKey = await reserve(property,preferredDate,preferredTimeSlot);
  const viewing = await Viewing.create({
    slotKey,
    property,
    customer: requester ? requester._id : undefined,
    guestDetails: requester
      ? undefined
      : {
          name: guestDetails.name,
          email: String(guestDetails.email).toLowerCase(),
          phone: guestDetails.phone,
        },
    preferredDate,
    preferredTimeSlot,
    viewingType: viewingType || 'In-Person',
    notes,
  });

  const populated = await Viewing.findById(viewing._id).populate(
    'property',
    'title price priceFrequency address images'
  );

  require('../../utils/email').request('Viewing', viewing, 'request received', requester?.email, true);
  return res.status(201).json({
    success: true,
    message: 'Viewing requested successfully. Our Irlam branch will confirm shortly.',
    data: populated,
  });
});

// @desc    My viewing requests (also matches guest bookings made with my email)
// @route   GET /api/viewings/my
// @access  Private
const getMyViewings = asyncHandler(async (req, res) => {
  const viewings = await Viewing.find({
    $or: [{ customer: req.user._id }, ...(req.user.isVerified ? [{ customer: null, 'guestDetails.email': req.user.email }] : [])],
  })
    .select('-adminNotes')
    .sort({ preferredDate: 1 })
    .populate('property', 'title price priceFrequency address images status');

  return res.status(200).json({ success: true, count: viewings.length, data: viewings });
});

// Only the owner or a verified account matching an unclaimed guest request may change it.
function updateAppointment(cancel) {
  return asyncHandler(async (req, res) => {
    const changes = { status: cancel ? 'Cancelled' : 'Rescheduled' };
    if (!cancel) {
      const { preferredDate, preferredTimeSlot } = req.body || {};
      changes.preferredDate = preferredDate;
      changes.preferredTimeSlot = preferredTimeSlot;
    }
    const owner = { $or: [{ customer:req.user._id }, ...(req.user.isVerified ?
      [{ customer:null, 'guestDetails.email':req.user.email }] : [])] };
    const filter = { _id:req.params.id, ...owner, status: { $in:['Pending','Confirmed','Rescheduled'] } };
    if (!cancel) {
      const original = await Viewing.findOne(filter);
      if (!original) return res.status(404).json({success:false,message:'No active viewing found.'});
      changes.slotKey = await reserve(original.property, changes.preferredDate, changes.preferredTimeSlot, original._id);
      filter.preferredDate = original.preferredDate;
      filter.preferredTimeSlot = original.preferredTimeSlot;
    }
    const data = await Viewing.findOneAndUpdate(filter, { $set:changes, $unset:cancel ? {slotKey:1} : {reminderDate:1} }, { returnDocument:'after',runValidators:true })
      .select('-adminNotes');
    if (!data) return res.status(404).json({success:false,message:'No active viewing found.'});
    require('../../utils/email').request('Viewing', data, cancel ? 'cancelled' : 'reschedule requested', req.user.email, true);
    return res.json({success:true,data,message:cancel ? 'Viewing cancelled.' : 'New time requested.'});
  });
}

module.exports = { availability, createViewing, getMyViewings, cancelViewing:updateAppointment(true), rescheduleViewing:updateAppointment(false) };
