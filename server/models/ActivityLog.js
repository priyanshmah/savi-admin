import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    userRole: { type: String, required: true },
    action: { type: String, required: true },
    details: { type: String },
    ipAddress: { type: String, default: "192.168.1.10" },
  },
  { timestamps: true }
);

const ActivityLog = mongoose.models?.ActivityLog || mongoose.model("ActivityLog", activityLogSchema);
export default ActivityLog;
