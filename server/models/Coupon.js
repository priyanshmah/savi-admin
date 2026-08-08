import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    type: {
      type: String,
      enum: ["Percentage", "Flat", "Free Shipping"],
      default: "Percentage",
    },
    value: { type: Number, required: true }, // e.g. 15 for 15% or 500 for ₹500
    minOrderValue: { type: Number, default: 0 },
    maxDiscount: { type: Number },
    usageLimit: { type: Number, default: 1000 },
    timesUsed: { type: Number, default: 0 },
    expiryDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Coupon = mongoose.models?.Coupon || mongoose.model("Coupon", couponSchema);
export default Coupon;
