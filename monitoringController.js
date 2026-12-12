
import Server from "../models/Server.js";
import Incident from "../models/Incident.js";
import { detectResourceIssues } from "../services/monitoringService.js";

// Detect resource issues and automatically create incidents
export const getMonitoringAlerts = async (req, res) => {
  try {
    const servers = await Server.find();
    const alerts = [];

    for (const server of servers) {
      const issues = detectResourceIssues(server);

      for (const issue of issues) {
        const title = `${issue.metric} Usage Alert - ${server.name}`;

        // Check whether an active incident already exists
        const existingIncident = await Incident.findOne({
          title,
          server: server._id,
          status: { $in: ["Open", "Acknowledged"] }
        });

        let incident = existingIncident;
        let incidentCreated = false;

        // Create a new incident only if no active duplicate exists
        if (!existingIncident) {
          incident = await Incident.create({
            title,
            description: issue.message,
            server: server._id,
            severity: issue.severity,
            assignedTo: "System Monitor"
          });

          incidentCreated = true;
        }

        alerts.push({
          serverId: server._id,
          serverName: server.name,
          provider: server.provider,
          region: server.region,
          ...issue,
          incidentCreated,
          incidentId: incident._id
        });
      }
    }

    return res.status(200).json({
      success: true,
      count: alerts.length,
      message: "Resource monitoring and incident detection completed successfully",
      data: alerts
    });

  } catch (error) {
    console.error("Monitoring error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to detect resource issues and create incidents"
    });
  }
};
