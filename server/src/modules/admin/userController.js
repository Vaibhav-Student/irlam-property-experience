const User = require('../users/User');
const asyncHandler = require('../../utils/asyncHandler');
const { paginate, listResponse } = require('./pagination');

/* ---------------- Admin: Users ---------------- */

// @desc    List users, optionally filtered by role (customer/landlord/tenant/admin)
// @route   GET /api/admin/users?role=customer
const adminCreateUser = asyncHandler(async (req, res) => {
  const { name, email, phone, role, password, address } = req.body || {};
  if (typeof password !== 'string' || password.length < 8 || password.length > 256) {
    return res.status(400).json({ success: false, message: 'Use a password between 8 and 256 characters.' });
  }
  const user = await User.create({ name, email, phone, role, password, address });
  return res.status(201).json({ success: true, data: user });
});

const adminListUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req);
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.search) {
    const rx = new RegExp(String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { email: rx }, { phone: rx }];
  }
  const [total, data] = await Promise.all([
    User.countDocuments(filter),
    User.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
  ]);
  return listResponse(res, data, total, { page, limit });
});

// @desc    Get one user
// @route   GET /api/admin/users/:id
const adminGetUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).populate('savedProperties', 'title price');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.status(200).json({ success: true, data: user });
});

// @desc    Update a user (role, activation, verification, profile fields)
// @route   PUT /api/admin/users/:id
const adminUpdateUser = asyncHandler(async (req, res) => {
  const allowed = ['name', 'email', 'phone', 'role', 'isVerified', 'isActive', 'address', 'avatar'];
  const data = {};
  allowed.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });
  if (String(req.user._id) === req.params.id.toLowerCase() &&
      ((data.role !== undefined && data.role !== 'admin') || (data.isActive !== undefined && data.isActive !== true))) {
    return res.status(400).json({ success: false, message: 'You cannot disable or demote yourself' });
  }
  if (data.email) data.email = String(data.email).toLowerCase().trim();

  if (data.role && data.role !== 'landlord' && await require('../properties/Property').exists({ landlord: req.params.id })) {
    return res.status(409).json({ success: false, message: 'Reassign this landlord’s properties before changing their role.' });
  }
  const current = await User.findById(req.params.id);
  if (!current) return res.status(404).json({ success: false, message: 'User not found' });
  const update = { $set: data };
  if ((data.role !== undefined && data.role !== current.role) || data.isActive === false ||
      (data.email && data.email !== current.email)) {
    update.$inc = { sessionVersion: 1 };
    update.$unset = { otpCode: 1, otpExpires: 1, resetPasswordToken: 1, resetPasswordExpire: 1 };
  }
  const user = await User.findByIdAndUpdate(req.params.id, update, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.status(200).json({ success: true, message: 'User updated', data: user });
});

// @desc    Delete a user (admins cannot delete themselves)
// @route   DELETE /api/admin/users/:id
const adminDeleteUser = asyncHandler(async (req, res) => {
  if (String(req.params.id).toLowerCase() === String(req.user._id)) {
    return res.status(400).json({ success: false, message: 'You cannot delete your own admin account' });
  }
  const linked = await Promise.all([
    require('../properties/Property').exists({ landlord: req.params.id }),
    require('../bookings/Viewing').exists({ customer: req.params.id }),
    require('../bookings/Valuation').exists({ customer: req.params.id }),
    require('../bookings/Enquiry').exists({ customer: req.params.id }),
  ]);
  if (linked.some(Boolean)) return res.status(409).json({ success: false, message: 'This account has linked records. Deactivate it instead.' });
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.status(200).json({ success: true, message: 'User deleted' });
});

module.exports = {
  adminCreateUser,
  adminListUsers,
  adminGetUser,
  adminUpdateUser,
  adminDeleteUser,
};
