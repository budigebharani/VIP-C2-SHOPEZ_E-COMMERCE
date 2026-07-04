import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
      maxlength: [120, 'Product name cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a product description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a product price'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      validate: {
        validator: function (value) {
          // 'this' refers to the document. Only works on creation, not update by default.
          return !value || value < this.price;
        },
        message: 'Discount price ({VALUE}) must be lower than the base price',
      },
    },
    images: [
      {
        url: {
          type: String,
          required: true,
          default: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
        },
        publicId: {
          type: String,
          default: 'default_product_img',
        },
      },
    ],
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Product must belong to a parent category'],
    },
    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subcategory',
    },
    brand: {
      type: String,
      required: [true, 'Please specify the brand name'],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, 'Please specify product warehouse stock quantity'],
      min: [0, 'Stock levels cannot fall below zero'],
      default: 0,
    },
    ratings: {
      type: Number,
      default: 0,
      min: [0, 'Rating cannot be below 0'],
      max: [5, 'Rating cannot exceed 5'],
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes to speed up queries on catalog pages (Search, Filters, Categories)
ProductSchema.index({ name: 'text', description: 'text' });
ProductSchema.index({ price: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ brand: 1 });

export default mongoose.model('Product', ProductSchema);
