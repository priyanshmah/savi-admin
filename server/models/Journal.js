import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    excerpt: { type: String },
    bannerImage: { type: String },
    author: { type: String, default: "SAVI Editorial Team" },
    category: { type: String, default: "Fashion & Culture" },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ["Draft", "Published", "Scheduled"],
      default: "Draft",
    },
    publishedAt: { type: Date },
    scheduledFor: { type: Date },
    metaDescription: { type: String },
    keywords: [{ type: String }],
    readingTime: { type: String, default: "5 min read" },
    isFeatured: { type: Boolean, default: false },
    viewsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Journal = mongoose.models?.Journal || mongoose.model("Journal", journalSchema);
export default Journal;
