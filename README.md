# CloudPulse – Cloud Incident Intelligence Platform

CloudPulse is a MERN stack application designed to monitor simulated cloud infrastructure resources, identify abnormal resource usage, and manage infrastructure incidents through a centralized dashboard.

**Note:** This project uses simulated monitoring data. It does not connect to live AWS, Azure, or Google Cloud monitoring services.

## Features

- Infrastructure dashboard with server health summaries.
- Server resource usage visualization for CPU, memory, and disk.
- Server management and resource status display.
- Smart Resource Monitoring with configurable 90% thresholds.
- Automatic detection of abnormal resource usage.
- Automatic incident creation for detected issues.
- Duplicate active incident prevention.
- Incident creation and assignment.
- Incident acknowledgement and resolution.
- Resolution notes and timestamps.
- MongoDB persistence.
- Frontend and backend API integration.
- Input validation and error handling.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- Recharts
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript

## Project Structure

```text
CloudPulse/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Architecture

CloudPulse follows a client-server architecture.

1. React provides the user interface and dashboard.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to their respective controllers.
4. Controllers perform validation and application operations.
5. Mongoose communicates with MongoDB Atlas.
6. The monitoring service checks simulated server resource usage and identifies threshold violations.
7. The monitoring controller creates incidents while preventing duplicate active incidents.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tanishnelluri/CloudPulse.git
cd CloudPulse
```

**GitHub Repository:** https://github.com/tanishnelluri/CloudPulse

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory using `.env.example` as a reference.

Configure your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend address: `http://localhost:5000`

### 3. Set Up the Frontend

Open a second terminal from the project root directory:

```bash
cd client
npm install
npm run dev
```

Frontend address: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/servers` | Retrieve servers |
| POST | `/api/servers` | Create a server |
| GET | `/api/incidents` | Retrieve incidents |
| POST | `/api/incidents` | Create an incident |
| PATCH | `/api/incidents/:id` | Update incident details |
| PATCH | `/api/incidents/:id/status` | Update incident status |
| GET | `/api/monitoring/alerts` | Run resource monitoring and detect issues |

## Smart Resource Monitoring

The monitoring service checks CPU, memory, and disk utilization.

The configured threshold for each resource is 90%.

When a resource reaches or exceeds its threshold:

- The monitoring service identifies the issue.
- An incident is automatically generated.
- Existing active incidents are checked to prevent duplicates.
- The monitoring result is returned to the frontend.

## Testing and Validation

The following backend scenarios were tested during development:

- Successful server retrieval.
- Incident creation.
- Required field validation.
- Invalid server ID validation.
- Nonexistent server validation.
- Invalid severity validation.
- Duplicate active incident prevention.
- Incident status updates.
- Resolution note persistence.
- Automatic resource issue detection.
- Repeated monitoring without duplicate active incidents.

## Limitations

- Monitoring information is simulated and not collected from live cloud providers.
- Resource thresholds are currently configured in the backend.
- The application is designed as a demonstration project.
- Production authentication, authorization, and live cloud integrations are not currently implemented.

## AI-Assisted Development

AI tools were used during development for assistance with code generation, debugging, explanations, and implementation improvements.

**Code0 VS Code Extension Activities**

Document 3–5 actual Code0-assisted development activities here, including:

- The development task or problem submitted to Code0.
- The code or suggestions generated by Code0.
- How the generated code was independently reviewed and tested.
- The outcome of the activity.

Complete this section based on actual Code0 usage before final submission.

## Future Enhancements

- Live cloud provider integrations.
- User authentication and role-based access.
- Configurable resource thresholds.
- Historical resource monitoring.
- Advanced incident analytics.
- Automated notifications.

## Author

**Tanish Nelluri**

B.Tech – Computer Science and Engineering

KL University
