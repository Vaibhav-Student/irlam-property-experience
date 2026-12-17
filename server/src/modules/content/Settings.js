const mongoose = require('mongoose');

/** Singleton agency configuration — only one document should ever exist. */
const settingsSchema = new mongoose.Schema(
  {
    agencyName: { type: String, default: 'Irlam Local Property Experience', trim: true },
    branchAddress: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    whatsappNumber: { type: String, trim: true },
    openingHours: { type: String, trim: true },
    socialLinks: {
      facebook: { type: String, trim: true },
      instagram: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      twitter: { type: String, trim: true },
    },
    homeAction: String,
    homeTitle: String,
    aboutIntro: { type:String, trim:true },
    aboutMission: { type:String, trim:true },
    aboutVision: { type:String, trim:true },
    homeIntro: String,
    privacyPolicy: String,
    termsConditions: String,
    categories: [{ type: String, trim: true }],
    cookieBannerText: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);

