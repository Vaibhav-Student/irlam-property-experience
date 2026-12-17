const mongoose = require('mongoose');

const viewingSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: [true, 'Property is required'],
    },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    // Guest bookings fill this instead of referencing a User.
    guestDetails: {
      name: { type: String, trim: true },
      email: { type: String, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'], trim: true, lowercase: true },
      phone: { type: String, trim: true },
    },
    slotKey: { type:String, select:false },
    reminderDate: { type:String, select:false },
    preferredDate: { type: Date, required: [true, 'Preferred date is required'] },
    preferredTimeSlot: { type: String, required: [true, 'Preferred time slot is required'] },
    viewingType: {
      type: String,
      enum: ['In-Person', 'Video Call'],
      default: 'In-Person',
    },
    notes: { type: String },
    adminNotes: { type: String },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

// Only active reservations carry a key. Concurrent writes cannot claim the same slot.
viewingSchema.index({ slotKey:1 }, { unique:true, sparse:true });
viewingSchema.index({ property:1, preferredDate:1, status:1 });
viewingSchema.index({ customer: 1, preferredDate: 1 });
viewingSchema.index({ status: 1, preferredDate: 1 });
viewingSchema.index({ 'guestDetails.email': 1 });

module.exports = mongoose.model('Viewing', viewingSchema);

