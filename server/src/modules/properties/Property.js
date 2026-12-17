const mongoose = require('mongoose');
const slugify = require('../../utils/slugify');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Property title is required'], trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: [true, 'Property description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    priceFrequency: {
      type: String,
      enum: ['total', 'pcm', 'pw'],
      default: 'total',
    },
    listingType: {
      type: String,
      enum: ['residential-sale', 'residential-rent', 'commercial-sale', 'commercial-rent'],
      required: [true, 'Listing type is required'],
    },
    propertyType: {
      type: String,
      enum: [
        'Detached',
        'Semi-Detached',
        'Terraced',
        'Bungalow',
        'Apartment',
        'Studio',
        'Retail',
        'Office',
        'Industrial',
        'Land',
      ],
      required: [true, 'Property type is required'],
    },
    completedAt: Date,
    status: {
      type: String,
      enum: ['Available', 'Under Offer', 'Sold', 'Let Agreed', 'Rented', 'Draft'],
      default: 'Available',
    },
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 1, min: 0 },
    receptions: { type: Number, default: 1, min: 0 },
    areaSqFt: { type: Number, min: 0 },
    epcRating: {
      type: String,
      enum: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Exempt'],
    },
    tenure: {
      type: String,
      enum: ['Freehold', 'Leasehold', 'Share of Freehold', 'N/A'],
    },
    councilTaxBand: { type: String, trim: true },
    depositAmount: { type: Number, min: 0 },
    availableFrom: { type: Date },
    address: {
      street: { type: String, trim: true },
      area: { type: String, trim: true }, // e.g. 'Irlam', 'Cadishead'
      city: { type: String, default: 'Manchester', trim: true },
      postcode: { type: String, trim: true }, // e.g. 'M44 6AA'
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      // [lng, lat] — e.g. Irlam is roughly [-2.441, 53.443]
      coordinates: {
        type: [Number],
        default: undefined,
        validate: {
          validator: (coords) =>
            Array.isArray(coords) &&
            coords.length === 2 && coords.every(Number.isFinite) &&
            coords[0] >= -180 &&
            coords[0] <= 180 &&
            coords[1] >= -90 &&
            coords[1] <= 90,
          message: 'Coordinates must be [longitude, latitude] within valid ranges',
        },
      },
    },
    category: { type: String, trim: true },
    parking: String,
    garden: String,
    features: [{ type: String, trim: true }],
    images: [{ type: String }],
    floorPlan: { type: String },
    virtualTourUrl: { type: String },
    featured: { type: Boolean, default: false },
    viewsCount: { type: Number, default: 0 },
    landlord: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    agent: {
      name: { type: String, trim: true },
      phone: { type: String, trim: true },
      email: { type: String, trim: true },
      whatsapp: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

// Auto-generate a unique slug from the title when missing.
propertySchema.pre('save', async function generateSlug() {
  if (this.slug) return;
  const base = slugify(this.title) || 'property';
  let slug = base;
  let counter = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await mongoose.models.Property.exists({ slug, _id: { $ne: this._id } })) {
    counter += 1;
    slug = `${base}-${counter}`;
  }
  this.slug = slug;
});

propertySchema.index({ 'location.coordinates': '2dsphere' });
propertySchema.index({ listingType: 1, status: 1, price: 1 });
propertySchema.index({
  title: 'text',
  description: 'text',
  'address.street': 'text',
  'address.area': 'text',
  'address.postcode': 'text',
});
propertySchema.index({ featured: 1, status: 1 });

module.exports = mongoose.model('Property', propertySchema);


