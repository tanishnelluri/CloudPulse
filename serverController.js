
import Server from "../models/Server.js";

// Add a new server
export const createServer = async (req, res) => {
  try {
    const {
      name,
      provider,
      region,
      status,
      cpuUsage,
      memoryUsage,
      diskUsage
    } = req.body;

    const newServer = await Server.create({
      name,
      provider,
      region,
      status,
      cpuUsage,
      memoryUsage,
      diskUsage
    });

    res.status(201).json({
      success: true,
      message: "Server created successfully",
      data: newServer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all servers
export const getServers = async (req, res) => {
  try {
    const servers = await Server.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: servers.length,
      data: servers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve servers"
    });
  }
};
