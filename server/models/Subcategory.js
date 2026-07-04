import mongoose from 'mongoose';

const SubcategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a subcategory name'],
      trim: true,
      maxlength: [32, 'Subcategory name cannot exceed 32 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Subcategory must belong to a parent category'],
    },
  },
  { timestamps: true }
);

// Mongoose Pre-Save Hook: Auto-generate slug from name
SubcategorySchema.pre('save', function () {
  if (!this.isModified('name')) {
    return;
  }
  this.slug = this.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
});

export default mongoose.model('Subcategory', SubcategorySchema);
