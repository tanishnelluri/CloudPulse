
import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Incident title is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Incident description is required"],
      trim: true
    },
    server: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Server",
      required: true
    },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },
    status: {
      type: String,
      enum: ["Open", "Acknowledged", "Resolved"],
      default: "Open"
    },
    assignedTo: {
      type: String,
      default: "Unassigned",
      trim: true
    },
    resolutionNotes: {
      type: String,
      default: ""
    },
    resolvedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

const Incident = mongoose.model("Incident", incidentSchema);

export default Incident;
