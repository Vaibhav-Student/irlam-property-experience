const mongoose = require('mongoose');

const valuationSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    ownerName: { type: String, required: [true, 'Owner name is required'], trim: true },
    email: { type: String, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'], required: [true, 'Email is required'], trim: true, lowercase: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    address: { type: String, required: [true, 'Property address is required'], trim: true },
    postcode: { type: String, required: [true, 'Postcode is required'], trim: true },
    valuationType: {
      type: String,
      enum: ['Sale', 'Letting', 'Both'],
      required: [true, 'Valuation type is required'],
    },
    propertyType: { type: String, trim: true },
    bedrooms: { type: Number, min: 0 },
    preferredDate: { type: Date },
    notes: { type: String },
    assignedAgent: { type: String, trim: true },
    estimatedMonthlyRent: { type: Number, min: 0 },
    estimatedValueMin: { type: Number, min: 0 },
    estimatedValueMax: { type: Number, min: 0 },
    status: {
      type: String,
      enum: ['New', 'Scheduled', 'Completed', 'Archived'],
      default: 'New',
    },
  },
  { timestamps: true }
);

valuationSchema.index({ customer: 1, createdAt: -1 });
valuationSchema.index({ status: 1, createdAt: -1 });
valuationSchema.index({ email: 1 });

module.exports = mongoose.model('Valuation', valuationSchema);

