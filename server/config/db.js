import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || "mongodb+srv://priyanshmah17:OFMZg7J3hPCJwaYM@ubazaar.p6glbik.mongodb.net/?appName=ubazaar";
    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.log(`MongoDB Connection Note: ${error} - API running with mock data fallback mode.`);
    return false;
  }
};
