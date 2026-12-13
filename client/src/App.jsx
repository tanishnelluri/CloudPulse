
import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import {
  Activity,
  AlertTriangle,
  CheckCircle,
  Server,
  RefreshCw,
  Cloud,
  ShieldCheck,
  Plus,
  X,
  ShieldAlert
} from "lucide-react";

import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [servers, setServers] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Smart monitoring state
  const [monitoring, setMonitoring] = useState(false);

  // Create incident form states
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creatingIncident, setCreatingIncident] = useState(false);

  const [newIncident, setNewIncident] = useState({
    title: "",
    description: "",
    server: "",
    severity: "Medium",
    assignedTo: "Admin"
  });

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setError("");

      const [serverResponse, incidentResponse] = await Promise.all([
        axios.get(`${API_URL}/servers`),
        axios.get(`${API_URL}/incidents`)
      ]);

      setServers(serverResponse.data.data || []);
      setIncidents(incidentResponse.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to CloudPulse backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Run Smart Resource Monitoring
  const handleRunMonitoring = async () => {
    try {
      setMonitoring(true);
      setError("");
      setSuccess("");

      const response = await axios.get(
        `${API_URL}/monitoring/alerts`
      );

      const alerts = response.data.data || [];

      const createdCount = alerts.filter(
        (alert) => alert.incidentCreated
      ).length;

      setSuccess(
        `Monitoring completed successfully. ${alerts.length} alerts detected and ${createdCount} new incidents created.`
      );

      await fetchDashboardData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to run smart monitoring. Please try again."
      );
    } finally {
      setMonitoring(false);
    }
  };

  // Update incident status
  const updateIncident = async (
    incidentId,
    status,
    resolutionNotes = ""
  ) => {
    try {
      setUpdatingId(incidentId);
      setError("");
      setSuccess("");

      await axios.patch(
        `${API_URL}/incidents/${incidentId}/status`,
        { status, resolutionNotes }
      );

      await fetchDashboardData();

      setSuccess("Incident status updated successfully.");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update incident. Please try again."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Resolve incident
  const handleResolve = (incidentId) => {
    const notes = window.prompt("Enter resolution notes:");

    if (notes === null || !notes.trim()) {
      return;
    }

    updateIncident(incidentId, "Resolved", notes.trim());
  };

  // Create new incident
  const handleCreateIncident = async (e) => {
    e.preventDefault();

    if (
      !newIncident.title.trim() ||
      !newIncident.description.trim() ||
      !newIncident.server
    ) {
      setError("Please complete all required incident fields.");
      return;
    }

    try {
      setCreatingIncident(true);
      setError("");
      setSuccess("");

      const response = await axios.post(
        `${API_URL}/incidents`,
        {
          ...newIncident,
          title: newIncident.title.trim(),
          description: newIncident.description.trim(),
          assignedTo: newIncident.assignedTo.trim() || "Unassigned"
        }
      );

      if (response.data.success) {
        setNewIncident({
          title: "",
          description: "",
          server: "",
          severity: "Medium",
          assignedTo: "Admin"
        });

        setShowCreateForm(false);

        await fetchDashboardData();

        setSuccess("Incident created successfully.");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create incident. Please try again."
      );
    } finally {
      setCreatingIncident(false);
    }
  };

  // Dashboard statistics
  const healthyServers = servers.filter(
    (server) => server.status === "Healthy"
  ).length;

  const criticalServers = servers.filter(
    (server) => server.status === "Critical"
  ).length;

  const openIncidents = incidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  // Chart data
  const resourceChartData = servers.map((server) => ({
    name: server.name,
    CPU: server.cpuUsage ?? 0,
    Memory: server.memoryUsage ?? 0,
    Disk: server.diskUsage ?? 0
  }));

  return (
    <div className="dashboard">

      {/* Header */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={25} />
          </div>

          <div>
            <h2>CloudPulse</h2>
            <p>Cloud Incident Intelligence</p>
          </div>
        </div>

        <div className="topbar-right">
          <span className="simulation-label">
            SIMULATED MONITORING DATA
          </span>

          <button
            className="refresh-btn"
            disabled={loading || monitoring}
            onClick={() => {
              setLoading(true);
              fetchDashboardData();
            }}
          >
            <RefreshCw size={15} />
            Refresh Data
          </button>
        </div>
      </header>

      <main className="main-content">

        {/* Welcome Section */}
        <section className="welcome">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Cloud Infrastructure Dashboard</h1>
            <p>
              Monitor your servers and manage infrastructure incidents.
            </p>
          </div>

          <span className="system-status">
            <CheckCircle size={15} />
            API Connected
          </span>
        </section>

        {/* Success Message */}
        {success && (
          <div className="success-message">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <AlertTriangle size={18} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading">
            <RefreshCw className="loading-icon" size={25} />
            <p>Loading CloudPulse data...</p>
          </div>
        ) : (
          <>

            {/* Dashboard Statistics */}
            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-icon blue">
                  <Server size={21} />
                </div>
                <p>Total Servers</p>
                <h2>{servers.length}</h2>
                <span>Registered infrastructure</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <CheckCircle size={21} />
                </div>
                <p>Healthy Servers</p>
                <h2 className="healthy">{healthyServers}</h2>
                <span>Operating normally</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon red">
                  <AlertTriangle size={21} />
                </div>
                <p>Critical Servers</p>
                <h2 className="critical">{criticalServers}</h2>
                <span>Require attention</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <Activity size={21} />
                </div>
                <p>Open Incidents</p>
                <h2>{openIncidents}</h2>
                <span>Awaiting resolution</span>
              </div>

            </section>

            {/* Smart Resource Monitoring */}
            <section className="section monitoring-section">

              <div className="section-heading">
                <div>
                  <h2>Smart Resource Monitoring</h2>
                  <p>
                    Automatically detect abnormal server resource usage
                    and generate incidents.
                  </p>
                </div>

                <span className="section-tag">
                  <ShieldAlert size={15} />
                  Automated Detection
                </span>
              </div>

              <div className="monitoring-card">
                <div className="monitoring-info">
                  <div className="monitoring-icon">
                    <Activity size={25} />
                  </div>

                  <div>
                    <h3>Resource Health Scanner</h3>
                    <p>
                      CPU, memory and disk thresholds are checked
                      across all registered servers.
                    </p>
                    <small>
                      Configured threshold: 90%
                    </small>
                  </div>
                </div>

                <button
                  className="monitoring-btn"
                  onClick={handleRunMonitoring}
                  disabled={monitoring}
                >
                  <RefreshCw
                    size={17}
                    className={monitoring ? "loading-icon" : ""}
                  />

                  {monitoring
                    ? "Scanning Servers..."
                    : "Run Smart Monitoring"}
                </button>
              </div>

            </section>

            {/* Resource Usage Analytics */}
            <section className="section">

              <div className="section-heading">
                <div>
                  <h2>Resource Usage Analytics</h2>
                  <p>
                    Compare CPU, memory and disk usage across servers
                  </p>
                </div>

                <span className="section-tag">
                  <Activity size={15} />
                  Usage Overview
                </span>
              </div>

              <div className="chart-card">
                {resourceChartData.length === 0 ? (
                  <div className="empty-state">
                    No server data available for the chart.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart
                      data={resourceChartData}
                      margin={{
                        top: 15,
                        right: 20,
                        left: 0,
                        bottom: 10
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 12 }}
                      />

                      <YAxis
                        domain={[0, 100]}
                        tickFormatter={(value) => `${value}%`}
                      />

                      <Tooltip
                        formatter={(value) => `${value}%`}
                      />

                      <Legend />

                      <Bar
                        dataKey="CPU"
                        fill="#3b82f6"
                        radius={[5, 5, 0, 0]}
                      />

                      <Bar
                        dataKey="Memory"
                        fill="#10b981"
                        radius={[5, 5, 0, 0]}
                      />

                      <Bar
                        dataKey="Disk"
                        fill="#f59e0b"
                        radius={[5, 5, 0, 0]}
                      />

                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

            </section>

            {/* Server Infrastructure */}
            <section className="section">

              <div className="section-heading">
                <div>
                  <h2>Server Infrastructure</h2>
                  <p>
                    Current simulated server health and resource usage
                  </p>
                </div>

                <span className="section-tag">
                  <Cloud size={15} />
                  {servers.length} Servers
                </span>
              </div>

              {servers.length === 0 ? (
                <div className="empty-state">
                  No servers found. Add servers to view infrastructure.
                </div>
              ) : (
                <div className="server-grid">

                  {servers.map((server) => (
                    <div className="server-card" key={server._id}>

                      <div className="server-card-top">
                        <div className="server-heading">
                          <div className="server-icon">
                            <Server size={19} />
                          </div>

                          <div>
                            <h3>{server.name}</h3>
                            <p>
                              {server.provider} · {server.region}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`status ${server.status.toLowerCase()}`}
                        >
                          {server.status}
                        </span>
                      </div>

                      <div className="metric">
                        <div className="metric-label">
                          <span>CPU Usage</span>
                          <strong>{server.cpuUsage}%</strong>
                        </div>

                        <div className="progress">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${server.cpuUsage}%`
                            }}
                          />
                        </div>
                      </div>

                      <div className="metric">
                        <div className="metric-label">
                          <span>Memory Usage</span>
                          <strong>{server.memoryUsage}%</strong>
                        </div>

                        <div className="progress">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${server.memoryUsage}%`
                            }}
                          />
                        </div>
                      </div>

                      <div className="metric">
                        <div className="metric-label">
                          <span>Disk Usage</span>
                          <strong>{server.diskUsage}%</strong>
                        </div>

                        <div className="progress">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${server.diskUsage}%`
                            }}
                          />
                        </div>
                      </div>

                    </div>
                  ))}

                </div>
              )}

            </section>

            {/* Incident Management */}
            <section className="section">

              <div className="section-heading">
                <div>
                  <h2>Incident Management</h2>
                  <p>
                    Track, acknowledge and resolve infrastructure incidents
                  </p>
                </div>

                <div className="incident-heading-actions">

                  <span className="section-tag">
                    {incidents.length} Total Incidents
                  </span>

                  <button
                    className="create-incident-btn"
                    onClick={() =>
                      setShowCreateForm(!showCreateForm)
                    }
                  >
                    {showCreateForm ? (
                      <X size={18} />
                    ) : (
                      <Plus size={18} />
                    )}

                    {showCreateForm
                      ? "Cancel"
                      : "Create Incident"}
                  </button>

                </div>
              </div>

              {/* Create Incident Form */}
              {showCreateForm && (
                <form
                  className="create-incident-form"
                  onSubmit={handleCreateIncident}
                >

                  <h3>Create New Incident</h3>

                  <div className="form-group">
                    <label>Incident Title</label>

                    <input
                      type="text"
                      placeholder="Enter incident title"
                      value={newIncident.title}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          title: e.target.value
                        })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>

                    <textarea
                      placeholder="Describe the incident"
                      value={newIncident.description}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          description: e.target.value
                        })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Select Server</label>

                    <select
                      value={newIncident.server}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          server: e.target.value
                        })
                      }
                      required
                    >
                      <option value="">Choose a server</option>

                      {servers.map((server) => (
                        <option
                          key={server._id}
                          value={server._id}
                        >
                          {server.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Severity</label>

                    <select
                      value={newIncident.severity}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          severity: e.target.value
                        })
                      }
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Assigned To</label>

                    <input
                      type="text"
                      placeholder="Enter assignee name"
                      value={newIncident.assignedTo}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          assignedTo: e.target.value
                        })
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="submit-incident-btn"
                    disabled={creatingIncident || servers.length === 0}
                  >
                    {creatingIncident
                      ? "Creating..."
                      : "Submit Incident"}
                  </button>

                </form>
              )}

              {/* Incident List */}
              <div className="incident-list">

                {incidents.length === 0 ? (
                  <div className="empty-state">
                    No incidents found.
                  </div>
                ) : (
                  incidents.map((incident) => (

                    <div className="incident-card" key={incident._id}>

                      <div className="incident-info">
                        <h3>{incident.title}</h3>

                        <p>{incident.description}</p>

                        <span>
                          Server: {incident.server?.name || "Unknown"}
                        </span>

                        <small className="assigned-text">
                          Assigned to: {incident.assignedTo}
                        </small>
                      </div>

                      <div className="incident-meta">

                        <div className="incident-badges">

                          <span
                            className={`severity ${incident.severity.toLowerCase()}`}
                          >
                            {incident.severity}
                          </span>

                          <span
                            className={`status ${incident.status.toLowerCase()}`}
                          >
                            {incident.status}
                          </span>

                        </div>

                        {incident.status !== "Resolved" && (
                          <div className="incident-actions">

                            {incident.status === "Open" && (
                              <button
                                className="acknowledge-btn"
                                disabled={updatingId === incident._id}
                                onClick={() =>
                                  updateIncident(
                                    incident._id,
                                    "Acknowledged"
                                  )
                                }
                              >
                                {updatingId === incident._id
                                  ? "Updating..."
                                  : "Acknowledge"}
                              </button>
                            )}

                            <button
                              className="resolve-btn"
                              disabled={updatingId === incident._id}
                              onClick={() =>
                                handleResolve(incident._id)
                              }
                            >
                              {updatingId === incident._id
                                ? "Updating..."
                                : "Resolve"}
                            </button>

                          </div>
                        )}

                        {incident.status === "Resolved" &&
                          incident.resolutionNotes && (
                            <p className="resolution-notes">
                              Resolution: {incident.resolutionNotes}
                            </p>
                          )}

                      </div>
                    </div>

                  ))
                )}

              </div>
            </section>

            {/* Footer */}
            <footer className="footer">

              <div>
                <ShieldCheck size={16} />
                CloudPulse Infrastructure Monitoring
              </div>

              <span>
                Demo environment · Simulated monitoring data
              </span>

            </footer>

          </>
        )}

      </main>
    </div>
  );
}

export default App;
