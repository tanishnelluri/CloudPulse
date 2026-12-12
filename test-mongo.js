
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

try {
  console.log("Testing MongoDB using Mongoose...");

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
  });

  console.log("SUCCESS: MongoDB connected!");
  console.log("Database:", mongoose.connection.name);

  await mongoose.disconnect();
  process.exit(0);
} catch (error) {
  console.error("FAILED:", error.message);
  process.exit(1);
}
