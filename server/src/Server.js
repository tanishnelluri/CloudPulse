
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import connectDB from "./config/db.js";
import serverRoutes from "./routes/serverRoutes.js";
import incidentRoutes from "./routes/incidentRoutes.js";
import monitoringRoutes from "./routes/monitoringRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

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

app.get("/", (req, res) => {
  res.send("Welcome to CloudPulse API");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CloudPulse server running on port ${PORT}`);
  });
};

startServer();
