
import mongoose from "mongoose";

const serverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Server name is required"],
      trim: true
    },
    provider: {
      type: String,
      required: true,
      enum: ["AWS", "Azure", "Google Cloud", "Local"]
    },
    region: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["Healthy", "Warning", "Critical", "Offline"],
      default: "Healthy"
    },
    cpuUsage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    memoryUsage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    diskUsage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  },
  { timestamps: true }
);

const Server = mongoose.model("Server", serverSchema);

export default Server;
