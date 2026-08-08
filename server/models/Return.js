import mongoose from "mongoose";

const returnSchema = new mongoose.Schema(
  {
    returnNumber: { type: String, required: true, unique: true },
    orderNumber: { type: String, required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    productName: { type: String, required: true },
    reason: {
      type: String,
      enum: ["Defective / Damaged", "Size / Fit Issue", "Color Mismatch", "Changed Mind", "Incorrect Item Delivered"],
      required: true,
    },
    actionRequested: {
      type: String,
      enum: ["Refund to Original Method", "Store Credit", "Replacement"],
      default: "Refund to Original Method",
    },
    images: [{ type: String }],
    status: {
      type: String,
      enum: ["Pending Approval", "Approved", "Rejected", "Item Picked Up", "Completed"],
      default: "Pending Approval",
    },
    refundAmount: { type: Number, required: true },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

const Return = mongoose.models?.Return || mongoose.model("Return", returnSchema);
export default Return;
