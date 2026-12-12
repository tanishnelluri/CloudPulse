
import mongoose from "mongoose";
import Incident from "../models/Incident.js";
import Server from "../models/Server.js";

// Create a new incident
export const createIncident = async (req, res) => {
  try {
    let {
      title,
      description,
      server,
      severity = "Medium",
      assignedTo = "Unassigned"
    } = req.body;

    // Validate required fields
    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      !title.trim() ||
      !description.trim() ||
      !server
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, description and server are required."
      });
    }

    // Validate MongoDB server ID
    if (!mongoose.Types.ObjectId.isValid(server)) {
      return res.status(400).json({
        success: false,
        message: "Invalid server ID."
      });
    }

    // Validate severity
    const allowedSeverities = [
      "Low",
      "Medium",
      "High",
      "Critical"
    ];

    if (!allowedSeverities.includes(severity)) {
      return res.status(400).json({
        success: false,
        message: "Invalid severity. Choose Low, Medium, High or Critical."
      });
    }

    // Check whether the server exists
    const serverExists = await Server.findById(server);

    if (!serverExists) {
      return res.status(404).json({
        success: false,
        message: "Server not found."
      });
    }

    // Prevent duplicate active incidents
    const existingIncident = await Incident.findOne({
      title: title.trim(),
      server,
      status: { $in: ["Open", "Acknowledged"] }
    });

    if (existingIncident) {
      return res.status(409).json({
        success: false,
        message: "An active incident with this title already exists for this server."
      });
    }

    // Create incident
    const incident = await Incident.create({
      title: title.trim(),
      description: description.trim(),
      server,
      severity,
      assignedTo:
        typeof assignedTo === "string" && assignedTo.trim()
          ? assignedTo.trim()
          : "Unassigned"
    });

    return res.status(201).json({
      success: true,
      message: "Incident created successfully.",
      data: incident
    });

  } catch (error) {
    console.error("Create incident error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create incident. Please try again."
    });
  }
};

// Get all incidents
export const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate("server", "name provider region status")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });

  } catch (error) {
    console.error("Get incidents error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve incidents."
    });
  }
};

// Update incident status
export const updateIncidentStatus = async (req, res) => {
  try {
    const { status, resolutionNotes } = req.body;

    const allowedStatuses = [
      "Open",
      "Acknowledged",
      "Resolved"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident status."
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID."
      });
    }

    const updateData = { status };

    if (status === "Resolved") {
      updateData.resolutionNotes =
        typeof resolutionNotes === "string"
          ? resolutionNotes.trim()
          : "";

      updateData.resolvedAt = new Date();
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Incident status updated successfully.",
      data: incident
    });

  } catch (error) {
    console.error("Update incident status error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update incident status."
    });
  }
};

// Update incident's linked server
export const updateIncident = async (req, res) => {
  try {
    const { server } = req.body;

    if (!server) {
      return res.status(400).json({
        success: false,
        message: "Server ID is required."
      });
    }

    if (!mongoose.Types.ObjectId.isValid(server)) {
      return res.status(400).json({
        success: false,
        message: "Invalid server ID."
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID."
      });
    }

    const serverExists = await Server.findById(server);

    if (!serverExists) {
      return res.status(404).json({
        success: false,
        message: "Server not found."
      });
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { server },
      { new: true, runValidators: true }
    ).populate("server", "name provider region status");

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Incident server updated successfully.",
      data: incident
    });

  } catch (error) {
    console.error("Update incident error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update incident."
    });
  }
};
