import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    size: {
      type: String,
      required: true,
      default: "One Size", // For sarees, dupattas, etc.
      trim: true,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
  },
  {
    _id: false,
  }
);

const variantSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    // Example:
    // "Red", "Black", "Blue Floral"
    color: {
      type: String,
      trim: true,
    },

    images: [
      {
        type: String,
        required: true,
      },
    ],

    videos: [
      {
        type: String,
        required: true,
      },
    ],

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    mrp: {
      type: Number,
      min: 0,
    },

    costPrice: {
      type: Number,
      min: 0,
    },

    gstPercent: {
      type: Number,
      default: 5,
    },

    inventory: {
      type: [inventorySchema],
      default: [
        {
          size: "One Size",
          stock: 0,
        },
      ],
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Variant", variantSchema);