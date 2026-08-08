import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // Basic Info
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      index: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    subtitle: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
    },

    // Category
    category: {
      type: String,
      required: true,
      enum: [
        "saree",
        "suit",
        "kurti",
        "gown",
        "dupatta",
        "blouse",
        "cordset",
        "lehanga",
      ],
      index: true,
    },

    subCategory: {
      type: String,
      trim: true,
    },

    // Display
    displayVariantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Variant",
      default: null
    },

    // Collection
    collectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
      required: true,
    },

    variants: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    images: {
      type: [String],
      default: [],
    },

    videos: {
      type: [String],
      default: [],
    },

    // Cached Pricing
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    mrp: {
      type: Number,
      default: 0,
    },

    // Cached Inventory
    totalVariants: {
      type: Number,
      default: 1,
      min: 1,
    },


    // Brand
    brand: {
      type: String,
      default: "SAVI Online",
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
    },

    countryOfOrigin: {
      type: String,
      default: "India",
    },

    // Reviews Summary
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    numReviews: {
      type: Number,
      default: 0,
    },

    // Flags
    isFeatured: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Search
    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    embedding: {
      type: [Number],
      default: [],
    },

    // SEO
    metaTitle: {
      type: String,
      trim: true,
    },

    metaDescription: {
      type: String,
      trim: true,
    },

    seo: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    totalStock: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Product", productSchema);