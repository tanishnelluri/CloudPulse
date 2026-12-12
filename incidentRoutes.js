
import express from "express";

import {
  createIncident,
  getIncidents,
  updateIncidentStatus,
  updateIncident
} from "../controllers/incidentController.js";

const router = express.Router();

// Create incident
router.post("/", createIncident);

// Get all incidents
router.get("/", getIncidents);

// Update incident status
router.patch("/:id/status", updateIncidentStatus);

// Update incident details (including linked server)
router.patch("/:id", updateIncident);

export default router;
