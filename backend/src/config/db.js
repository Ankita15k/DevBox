import mongoose from "mongoose";

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.log("MONGODB_URI not set — running with in-memory fallback store.");
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB.");
    return true;
  } catch (err) {
    console.error("MongoDB connection failed, falling back to in-memory store:", err.message);
    return false;
  }
}
