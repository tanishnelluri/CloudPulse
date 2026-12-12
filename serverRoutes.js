
import express from "express";

import {
  createServer,
  getServers
} from "../controllers/serverController.js";

const router = express.Router();

// Create a new server
router.post("/", createServer);

// Get all servers
router.get("/", getServers);

export default router;
