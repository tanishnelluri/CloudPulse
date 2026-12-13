
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import connectDB from "./config/db.js";
import serverRoutes from "./routes/serverRoutes.js";
import incidentRoutes from "./routes/incidentRoutes.js";
import monitoringRoutes from "./routes/monitoringRoutes.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL
].filter(Boolean);

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      // (for example, health checks and server-to-server requests)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    }
  })
);

app.use(express.json());

// API Routes
app.use("/api/servers", serverRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/monitoring", monitoringRoutes);

// Health Check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CloudPulse API is running successfully!",
    service: "CloudPulse Backend",
    status: "Healthy"
  });
});

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to CloudPulse API");
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`CloudPulse server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start CloudPulse server:", error.message);
    process.exit(1);
  }
};

startServer();
