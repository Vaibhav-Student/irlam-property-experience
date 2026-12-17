const mongoose = require('mongoose');
const User = require('./User');
const Viewing = require('../bookings/Viewing');
const Enquiry = require('../bookings/Enquiry');
const Valuation = require('../bookings/Valuation');
const Property = require('../properties/Property');
const asyncHandler = require('../../utils/asyncHandler');
const { singleFileToPath } = require('../../middleware/uploadMiddleware');

// @desc    Customer dashboard summary
// @route   GET /api/users/dashboard
// @access  Private
const getDashboard = asyncHandler(async (req, res) => {
  const accountFilter = emailField => ({
    $or: [{ customer: req.user._id }, ...(req.user.isVerified ? [{ customer: null, [emailField]: req.user.email }] : [])],
  });
  const today = new Date();
  today.setUTCHours(0,0,0,0);
  const upcoming = { ...accountFilter('guestDetails.email'), preferredDate: { $gte: today },
    status: { $in: ['Pending', 'Confirmed', 'Rescheduled'] } };
  const active = { ...accountFilter('email'), status: { $in: ['Unread','In Progress'] } };
  const [upcomingViewings, activeEnquiries, valuations, upcomingViewingsCount, activeEnquiriesCount, valuationsCount] = await Promise.all([
    Viewing.find(upcoming)
      .sort({ preferredDate: 1, preferredTimeSlot: 1 })
      .limit(10)
      .select('-adminNotes')
      .populate('property', 'title price priceFrequency address images status'),
    Enquiry.find(active)
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('property', 'title price address'),
    Valuation.find(accountFilter('email')).sort({ createdAt: -1 }).limit(5),
    Viewing.countDocuments(upcoming), Enquiry.countDocuments(active), Valuation.countDocuments(accountFilter('email')),
  ]);

  let saved = [];
  if (req.user.savedProperties?.length) {
    saved = await Property.find({ _id: { $in: req.user.savedProperties }, status: { $ne: 'Draft' } }).select(
      'title price priceFrequency address images status bedrooms bathrooms'
    );
  }

  return res.status(200).json({
    success: true,
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        role: req.user.role,
        isVerified: req.user.isVerified,
        avatar: req.user.avatar,
      },
      savedCount: saved.length,
      savedProperties: saved,
      upcomingViewings,
      upcomingViewingsCount,
      activeEnquiries,
      activeEnquiriesCount,
      recentValuations: valuations,
      valuationsCount,
    },
  });
});

// @desc    Update own profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const user = req.user;
  const { name, phone, address, preferences } = req.body || {};
  if (name !== undefined && (typeof name !== 'string' || !name.trim() || name.length > 100)) {
    return res.status(400).json({ success: false, message: 'Enter a valid name.' });
  }
  if (phone && !/^(?=.*\d)[+()\d .-]{7,25}$/.test(phone)) {
    return res.status(400).json({ success: false, message: 'Enter a valid phone number.' });
  }
  if (preferences !== undefined) {
    if (!preferences || typeof preferences !== 'object' || Array.isArray(preferences) ||
        Object.entries(preferences).some(([key,value]) =>
          !['listings','priceChanges','viewings','newsletter'].includes(key) || typeof value !== 'boolean')) {
      return res.status(400).json({ success:false, message:'Invalid notification preferences.' });
    }
    for (const [key,value] of Object.entries(preferences)) user.set('preferences.' + key, value);
  }
  if (name !== undefined) user.name = String(name).trim();
  if (phone !== undefined) user.phone = String(phone).trim();
  if (address !== undefined) {
    if (!address || typeof address !== 'object') return res.status(400).json({ success:false, message:'Invalid address.' });
    for (const field of ['street','area','city','postcode']) {
      if (typeof address[field] === 'string') user.set('address.' + field, address[field].trim());
    }
  }
  if (req.file) user.avatar = singleFileToPath(req.file);
  else if (req.body?.removeAvatar === true) user.avatar = undefined;
  await user.save();

  return res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      address: user.address,
      avatar: user.avatar,
      preferences: user.preferences,
      savedProperties: user.savedProperties,
    },
  });
});

// @desc    Change password (requires current password)
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'Current and new passwords are required' });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ success: false, message: 'New password must be at least 8 characters' });
  }
  const user = await User.findById(req.user._id).select('+password');
  const matches = await user.comparePassword(String(currentPassword));
  if (!matches) {
    return res.status(401).json({ success: false, message: 'Current password is incorrect' });
  }
  user.password = String(newPassword);
  await user.save();
  require('../../utils/email').passwordChanged(user);
  return res.status(200).json({ success: true, message: 'Password changed successfully' });
});

// @desc    List saved properties
// @route   GET /api/users/saved
// @access  Private
const getSavedProperties = asyncHandler(async (req, res) => {
  const saved = req.user.savedProperties?.length
    ? await Property.find({ _id: { $in: req.user.savedProperties }, status: { $ne: 'Draft' } })
    : [];
  return res.status(200).json({ success: true, count: saved.length, data: saved });
});

// @desc    Toggle save/unsave a property
// @route   POST /api/users/saved/:propertyId
// @access  Private
const toggleSavedProperty = asyncHandler(async (req, res) => {
  const { propertyId } = req.params;
  if (!mongoose.isValidObjectId(propertyId)) {
    return res.status(400).json({ success: false, message: 'Invalid property id' });
  }
  const property = await Property.findById(propertyId);
  if (!property || property.status === 'Draft') {
    return res.status(404).json({ success: false, message: 'Property not found' });
  }
  const saved = req.method === 'PUT' || (req.method === 'POST' &&
    !req.user.savedProperties.some(id => String(id) === propertyId));
  const update = saved ? { $addToSet: { savedProperties: propertyId } } : { $pull: { savedProperties: propertyId } };
  const user = await User.findByIdAndUpdate(req.user._id, update, { returnDocument: 'after' }).select('savedProperties');
  if (!user) return res.status(404).json({ success:false, message:'Account unavailable' });
  return res.json({
    success:true, saved, savedCount:user.savedProperties.length,
    message:saved ? 'Property saved' : 'Removed from saved properties',
  });
});

module.exports = {
  getDashboard,
  updateProfile,
  changePassword,
  getSavedProperties,
  toggleSavedProperty,
};



