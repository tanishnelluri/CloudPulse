
const THRESHOLDS = {
  cpuUsage: 90,
  memoryUsage: 90,
  diskUsage: 90
};

export const detectResourceIssues = (server) => {
  const issues = [];

  if (server.cpuUsage >= THRESHOLDS.cpuUsage) {
    issues.push({
      metric: "CPU",
      value: server.cpuUsage,
      threshold: THRESHOLDS.cpuUsage,
      severity: "Critical",
      message: `CPU usage is ${server.cpuUsage}% on ${server.name}`
    });
  }

  if (server.memoryUsage >= THRESHOLDS.memoryUsage) {
    issues.push({
      metric: "Memory",
      value: server.memoryUsage,
      threshold: THRESHOLDS.memoryUsage,
      severity: "Critical",
      message: `Memory usage is ${server.memoryUsage}% on ${server.name}`
    });
  }

  if (server.diskUsage >= THRESHOLDS.diskUsage) {
    issues.push({
      metric: "Disk",
      value: server.diskUsage,
      threshold: THRESHOLDS.diskUsage,
      severity: "Critical",
      message: `Disk usage is ${server.diskUsage}% on ${server.name}`
    });
  }

  return issues;
};

export default detectResourceIssues;
