import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(): Promise<void> {
  if (isConnected) return;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Check your .env file.");
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log("[db] Connected to MongoDB Atlas");
  } catch (err) {
    console.error("[db] Failed to connect to MongoDB Atlas:", err);
    // Don't crash the whole server on boot - search still works without DB,
    // it just means history/saved-jobs endpoints will fail until this is fixed.
  }

  mongoose.connection.on("error", (err) => {
    console.error("[db] Connection error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] Disconnected from MongoDB Atlas");
    isConnected = false;
  });
}
