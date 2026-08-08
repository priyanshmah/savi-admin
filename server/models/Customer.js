import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    city: { type: String, default: "Mumbai" },
    state: { type: String, default: "Maharashtra" },
    country: { type: String, default: "India" },
    totalOrders: { type: Number, default: 0 },
    lifetimeValue: { type: Number, default: 0 },
    segment: {
      type: String,
      enum: ["VIP", "Regular", "New", "Blacklisted"],
      default: "New",
    },
    loyaltyPoints: { type: Number, default: 100 },
    notes: { type: String },
    avatar: { type: String },
  },
  { timestamps: true }
);

const Customer = mongoose.models?.Customer || mongoose.model("Customer", customerSchema);
export default Customer;
