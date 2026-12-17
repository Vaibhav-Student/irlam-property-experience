const mongoose = require('mongoose');
const slugify = require('../../utils/slugify');

const contentSchema = new mongoose.Schema(
  {
    contentType: {
      type: String,
      enum: ['area-guide', 'blog', 'faq', 'testimonial', 'team'],
      required: [true, 'Content type is required'],
    },
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String },
    category: { type: String, trim: true }, // e.g. 'Irlam', 'Cadishead', 'Buying', 'Renting'
    summary: { type: String },
    body: { type: String },
    coverImage: { type: String },
    rating: { type: Number, min: 1, max: 5 }, // testimonials only
    authorOrRole: { type: String, trim: true },
    highlights: [{ type: String, trim: true }],
    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

contentSchema.pre('save', async function generateSlug() {
  if (this.slug) return;
  const base = slugify(this.title) || 'content';
  let slug = base;
  let counter = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await mongoose.models.Content.exists({ slug, _id: { $ne: this._id } })) {
    counter += 1;
    slug = `${base}-${counter}`;
  }
  this.slug = slug;
});

contentSchema.index({ contentType: 1, isPublished: 1, order: 1 });
contentSchema.index({ slug: 1 });
contentSchema.index({ contentType: 1, slug: 1 });

module.exports = mongoose.model('Content', contentSchema);


