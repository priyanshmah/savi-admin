import mongoose from "mongoose";

const collectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subTitle: { type: String, trim: true },
    description: { type: String },
    bannerImage: { type: String },
    thumbnail: { type: String },
    isFeatured: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Collection = mongoose.models?.Collection || mongoose.model("Collection", collectionSchema);
export default Collection;
