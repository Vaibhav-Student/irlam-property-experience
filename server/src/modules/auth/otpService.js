const crypto = require('crypto');

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const RESET_TTL_MS = 15 * 60 * 1000; // 15 minutes

function hashValue(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function safeEqual(a, b) {
  const bufA = Buffer.from(a || '');
  const bufB = Buffer.from(b || '');
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

const mail = require('../../utils/email');

async function deliverOtp(user, otp) {
  if (mail.configured()) {
    const messageId = await mail.send(user.email, 'Your verification code',
      'Your verification code is ' + otp + '. It expires in 10 minutes. Never share this code. If you did not request it, ignore this email.');
    if (messageId) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      await mail.checkOtpDelivery(messageId);
    }
    return;
  }
  if (['development', undefined].includes(process.env.NODE_ENV) && !process.env.OTP_DELIVERY_URL) {
    console.log('[OTP] Development code for %s: %s', user.email, otp);
    return;
  }
  const { OTP_DELIVERY_URL: url, OTP_DELIVERY_SECRET: secret } = process.env;
  const unavailable = () => Object.assign(new Error('Verification delivery is unavailable.'), { status: 503 });
  if (!url?.startsWith('https://') || !secret) throw unavailable();
  try {
    const response = await fetch(url, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + secret },
      body: JSON.stringify({ email: user.email, otp, expiresInSeconds: 600 }),
    });
    if (!response.ok) throw unavailable();
  } catch {
    throw unavailable();
  }
}

async function generateAndSaveOtp(user) {
  const otp = String(crypto.randomInt(100000, 1000000));
  // Preserve the current code if the provider rejects a resend.
  await deliverOtp(user, otp);
  user.otpCode = hashValue(otp);
  user.otpExpires = new Date(Date.now() + OTP_TTL_MS);
  await user.save();
  return otp;
}

/** True when the supplied OTP matches the stored hash and has not expired. */
function verifyOtp(user, otp) {
  if (!user || !user.otpCode || !user.otpExpires) return false;
  if (new Date(user.otpExpires).getTime() < Date.now()) return false;
  return safeEqual(hashValue(otp), user.otpCode);
}

async function clearOtp(user) {
  user.otpCode = undefined;
  user.otpExpires = undefined;
  await user.save();
}

/** Generate a random password-reset token; stores only its hash on the user. */
async function generateAndSaveResetToken(user) {
  const token = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = hashValue(token);
  user.resetPasswordExpire = new Date(Date.now() + RESET_TTL_MS);
  await user.save();
  return token;
}

function verifyResetToken(user, token) {
  if (!user || !user.resetPasswordToken || !user.resetPasswordExpire) return false;
  if (new Date(user.resetPasswordExpire).getTime() < Date.now()) return false;
  return safeEqual(hashValue(token), user.resetPasswordToken);
}

async function clearResetToken(user) {
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
}

module.exports = {
  generateAndSaveOtp,
  verifyOtp,
  clearOtp,
  generateAndSaveResetToken,
  verifyResetToken,
  clearResetToken,
  hashValue,
};

