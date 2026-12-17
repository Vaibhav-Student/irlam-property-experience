const User = require('../users/User');
const asyncHandler = require('../../utils/asyncHandler');
const generateToken = require('../../utils/generateToken');
const {
  generateAndSaveOtp,
  verifyOtp,
  clearOtp,
  generateAndSaveResetToken,
  verifyResetToken,
} = require('./otpService');

function publicUser(user) {
  return {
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
  };
}

function findByIdentifier(identifier) {
  if (!identifier) return null;
  const value = String(identifier).trim();
  if (value.includes('@')) return User.findOne({ email: value.toLowerCase() });
  const digits = value.replace(/\D/g, '');
  const query = [{ email: value.toLowerCase() }, { phone: value }];
  if (digits) {
    // Stored numbers may include spaces, e.g. "07700 900412".
    query.push({ phone: new RegExp(`^\\s*${digits.replace(/\s/g, '\\s*')}\\s*$`) });
  }
  return User.findOne({ $or: query });
}

// @desc    Register a new customer (OTP is generated for verification)
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email and password are required' });
  }
  if (String(password).length < 8) {
    return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
  }
  const existing = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (existing) {
    return res.status(400).json({ success: false, message: 'An account with this email address already exists' });
  }

  const user = await User.create({
    name: String(name).trim(),
    email: String(email).toLowerCase().trim(),
    phone: phone ? String(phone).trim() : undefined,
    password,
  });

  try {
    await generateAndSaveOtp(user);
  } catch (error) {
    if (error.status !== 503) throw error;
    return res.status(503).json({ success:false, verificationPending:true,
      message:'Account created, but the code could not be emailed. Use Resend code to retry.' });
  }

  return res.status(201).json({
    success: true,
    message: 'Account created. A verification code has been sent.',
    user: publicUser(user),
  });
});

// @desc    Verify OTP (account verification or password-reset authorisation)
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtpCode = asyncHandler(async (req, res) => {
  const { email, phone, otp, purpose } = req.body || {};
  const identifier = email || phone;
  if (!identifier || !otp) {
    return res.status(400).json({ success: false, message: 'Email/phone and OTP code are required' });
  }
  const user = await findByIdentifier(identifier);
  if (!user) return res.status(404).json({ success: false, message: 'Account not found' });
  if (!verifyOtp(user, otp)) {
    return res.status(400).json({ success: false, message: 'Invalid or expired verification code' });
  }

  await clearOtp(user);

  if (purpose === 'reset') {
    const resetToken = await generateAndSaveResetToken(user);
    return res.status(200).json({
      success: true,
      message: 'Code verified. Use the reset token to set a new password.',
      resetToken,
    });
  }

  const firstVerification = !user.isVerified;
  user.isVerified = true;
  await user.save();
  if (firstVerification) require('../../utils/email').notify(user.email, 'Account verified', 'Welcome to Irlam Property. Your email address has been verified.');
  return res.status(200).json({
    success: true,
    message: 'Account verified successfully',
    token: generateToken(user._id, user.sessionVersion),
    user: publicUser(user),
  });
});

// @desc    Resend OTP
// @route   POST /api/auth/resend-otp
// @access  Public
const resendOtp = asyncHandler(async (req, res) => {
  const { email, phone } = req.body || {};
  const identifier = email || phone;
  if (!identifier) {
    return res.status(400).json({ success: false, message: 'Email or phone is required' });
  }
  const user = await findByIdentifier(identifier);
  if (!user) return res.status(404).json({ success: false, message: 'Account not found' });
  await generateAndSaveOtp(user);
  return res.status(200).json({ success: true, message: 'A new verification code has been sent' });
});

// @desc    Login with email/phone + password
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, phone, identifier, password } = req.body || {};
  const idValue = identifier || email || phone;
  if (!idValue || !password) {
    return res.status(400).json({ success: false, message: 'Email/phone and password are required' });
  }
  const identifierText = String(idValue).trim();
  const user = await User.findOne(identifierText.includes('@')
    ? { email: identifierText.toLowerCase() } : { phone: identifierText }).select('+password');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email/phone or password' });
  }
  if (user.isActive === false) {
    return res.status(403).json({ success: false, message: 'This account has been deactivated. Please contact the branch.' });
  }
  const matches = await user.comparePassword(String(password));
  if (!matches) {
    return res.status(401).json({ success: false, message: 'Invalid email/phone or password' });
  }
  if (user.role === 'customer' && !user.isVerified) {
    await generateAndSaveOtp(user);
    return res.status(403).json({ success:false, verificationPending:true,
      message:'Check your email to finish verifying your account.' });
  }
  return res.status(200).json({
    success: true,
    message: 'Signed in successfully',
    token: generateToken(user._id, user.sessionVersion),
    user: publicUser(user),
  });
});

// @desc    Request a password-reset OTP
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = asyncHandler(async (req, res) => {
  const { email, phone, identifier } = req.body || {};
  const idValue = identifier || email || phone;
  if (!idValue) {
    return res.status(400).json({ success: false, message: 'Email or phone number is required' });
  }
  const user = await findByIdentifier(idValue);
  if (!user) return res.status(404).json({ success: false, message: 'Account not found' });
  await generateAndSaveOtp(user);
  return res.status(200).json({
    success: true,
    message: 'A 6-digit verification code has been sent. Verify it, then set your new password.',
  });
});

// @desc    Reset password using a reset token (from verify-otp) or a fresh OTP
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = asyncHandler(async (req, res) => {
  const { email, phone, identifier, otp, resetToken, newPassword, password } = req.body || {};
  const idValue = identifier || email || phone;
  const nextPassword = newPassword || password;
  if (!idValue || !nextPassword) {
    return res.status(400).json({ success: false, message: 'Email/phone and new password are required' });
  }
  if (String(nextPassword).length < 8) {
    return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
  }

  const user = await findByIdentifier(idValue);
  if (!user) return res.status(404).json({ success: false, message: 'Account not found' });

  let authorised = false;
  if (resetToken && verifyResetToken(user, resetToken)) authorised = true;
  if (!authorised && otp && verifyOtp(user, otp)) authorised = true;
  if (!authorised) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid or expired reset token/code. Please request a new verification code.' });
  }

  user.password = String(nextPassword); // pre-save hook hashes it
  user.isVerified = true;
  user.otpCode = undefined;
  user.otpExpires = undefined;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
  require('../../utils/email').passwordChanged(user);

  return res.status(200).json({
    success: true,
    message: 'Password updated successfully. You can now sign in.',
    token: generateToken(user._id, user.sessionVersion),
    user: publicUser(user),
  });
});

// @desc    Get the currently signed-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  return res.status(200).json({ success: true, user: publicUser(req.user) });
});

module.exports = {
  register,
  verifyOtp: verifyOtpCode,
  resendOtp,
  login,
  forgotPassword,
  resetPassword,
  getMe,
};


