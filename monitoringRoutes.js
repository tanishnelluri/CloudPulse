
import express from "express";

import {
  getMonitoringAlerts
} from "../controllers/monitoringController.js";

const router = express.Router();

router.get("/alerts", getMonitoringAlerts);

export default router;
