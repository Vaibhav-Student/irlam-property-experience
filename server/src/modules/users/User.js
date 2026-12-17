const crypto = require('crypto');
const mongoose = require('mongoose');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

/** Hash a password as `salt:hash` using Node's built-in scrypt (no extra dependency). */
async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = (await scrypt(password, salt, 64)).toString('hex');
  return `${salt}:${hash}`;
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'],
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['customer', 'landlord', 'tenant', 'admin'],
      default: 'customer',
    },
    isVerified: { type: Boolean, default: false },
    sessionVersion: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    preferences: {
      listings: { type: Boolean, default: false },
      priceChanges: { type: Boolean, default: false },
      viewings: { type: Boolean, default: false },
      newsletter: { type: Boolean, default: false },
    },
    savedProperties: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    ],
    address: {
      street: { type: String, trim: true },
      area: { type: String, trim: true },
      city: { type: String, default: 'Manchester', trim: true },
      postcode: { type: String, trim: true },
    },
    avatar: { type: String, trim: true },
    // One-time verification code (stored hashed, see utils/otpService.js)
    otpCode: { type: String },
    otpExpires: { type: Date },
    // Password-reset token (stored hashed, see controllers/authController.js)
    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },
  },
  { timestamps: true }
);

// Hash the password whenever it is set/changed.
userSchema.pre('save', async function hashOnSave() {
  if (!this.isModified('password')) return;
  if (!this.isNew) {
    this.sessionVersion += 1;
    this.otpCode = this.otpExpires = undefined;
    this.resetPasswordToken = this.resetPasswordExpire = undefined;
  }
  this.password = await hashPassword(this.password);
});

/** Compare a candidate password against the stored hash. */
userSchema.methods.comparePassword = async function comparePassword(candidate) {
  if (!this.password) return false;
  const [salt, storedHash] = this.password.split(':');
  if (!salt || !storedHash) return false;
  const candidateHash = await scrypt(candidate, salt, 64);
  return crypto.timingSafeEqual(
    Buffer.from(storedHash, 'hex'),
    candidateHash
  );
};

userSchema.set('toJSON', {
  transform(_doc, result) {
    for (const field of ['password', 'sessionVersion', 'otpCode', 'otpExpires', 'resetPasswordToken', 'resetPasswordExpire']) {
      delete result[field];
    }
    return result;
  },
});

module.exports = mongoose.model('User', userSchema);
module.exports.hashPassword = hashPassword;

