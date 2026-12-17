const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    enquiryType: {
      type: String,
      enum: ['Property', 'General', 'Mortgage', 'Sell', 'Let', 'Landlord', 'Tenant', 'Buyer'],
      required: [true, 'Enquiry type is required'],
    },
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'], required: [true, 'Email is required'], trim: true, lowercase: true },
    phone: { type: String, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: [true, 'Message is required'] },
    status: {
      type: String,
      enum: ['Unread', 'In Progress', 'Replied', 'Closed'],
      default: 'Unread',
    },
    adminReply: { type: String },
  },
  { timestamps: true }
);

enquirySchema.index({ customer: 1, createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ email: 1 });

module.exports = mongoose.model('Enquiry', enquirySchema);

