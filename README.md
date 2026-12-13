# CloudPulse – Cloud Incident Intelligence Platform

CloudPulse is a MERN stack application developed to monitor simulated cloud infrastructure resources, identify abnormal resource utilization, and manage infrastructure incidents through a centralized dashboard.

The application provides an overview of server health, visualizes CPU, memory, and disk utilization, and helps users identify and manage resource-related incidents.

**Note:** CloudPulse currently uses simulated resource monitoring data stored in MongoDB. It does not connect to or collect live monitoring data from AWS, Microsoft Azure, or Google Cloud.

## Live Demo

- **Frontend Application:** https://cloudpulse-frontend-mauve.vercel.app
- **Backend Health Check:** https://cloudpulse-backend-8m5f.onrender.com/api/health
- **GitHub Repository:** https://github.com/tanishnelluri/CloudPulse

- ## Application Screenshots

### 1. CloudPulse Dashboard
![CloudPulse Dashboard](screenshots/01-CloudPulse-Dashboard.png)

### 2. Resource Usage Analytics
![Resource Monitoring](screenshots/02-Resource-Monitoring.png)

### 3. Smart Resource Monitoring
![Smart Monitoring](screenshots/03-Smart-Monitoring.png)

### 4. Incident Management
![Incident Management](screenshots/04-Incident-Management.png)

## Features

### Infrastructure Dashboard
- Displays an overview of registered infrastructure servers.
- Shows server health summaries.
- Provides visibility into healthy, warning, and critical server statuses.
- Displays open incident information.

### Server Resource Monitoring
- Displays CPU, memory, and disk utilization.
- Provides resource usage visualizations.
- Supports multiple simulated cloud infrastructure providers.
- Stores server information and resource metrics in MongoDB.

### Smart Resource Monitoring
- Checks CPU, memory, and disk utilization against a configured 90% threshold.
- Identifies abnormal resource utilization.
- Generates incidents when resource thresholds are reached or exceeded.
- Checks for existing active incidents to help prevent duplicate incident creation.

### Incident Management
- Supports manual incident creation.
- Displays incident information and severity.
- Supports incident acknowledgement and resolution.
- Maintains resolution notes and timestamps.
- Stores incident information in MongoDB.

### Backend and API
- REST API integration between the frontend and backend.
- Input validation and error handling.
- MongoDB persistence using Mongoose.
- Separate routes, controllers, models, and monitoring services.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- MongoDB Atlas
- Mongoose

### Development and Deployment Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension
- Render – Backend Deployment
- Vercel – Frontend Deployment

## Project Architecture

CloudPulse follows a client-server architecture.

1. **Frontend:** React provides the dashboard, server information, resource visualizations, and incident management interface.
2. **API Communication:** Axios sends HTTP requests from the frontend to the backend.
3. **Backend:** Node.js and Express.js handle API requests and application logic.
4. **Routes and Controllers:** Routes direct requests to controllers, where validation and application operations are performed.
5. **Monitoring Service:** The monitoring service checks stored CPU, memory, and disk utilization against configured thresholds.
6. **Database:** Mongoose communicates with MongoDB Atlas to store and retrieve server and incident information.
7. **Incident Generation:** When resource utilization reaches or exceeds the configured threshold, the application generates an incident while checking for existing active incidents.

### Architecture Flow

React Frontend → Axios → Express REST API → Controllers and Services → Mongoose → MongoDB Atlas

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
│   ├── package.json
│   └── ...
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── Server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tanishnelluri/CloudPulse.git
cd CloudPulse
```

### 2. Configure the Backend

Open a terminal and run:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory. Use `.env.example` as a reference.

Add your MongoDB connection details:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

Backend health check:

`http://localhost:5000/api/health`

### 3. Configure the Frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

Open the frontend address in your browser to access CloudPulse.

## API Endpoints

The following REST API endpoints are used by the application:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend service health |
| GET | `/api/servers` | Retrieve registered servers |
| POST | `/api/servers` | Create a server |
| GET | `/api/incidents` | Retrieve incidents |
| POST | `/api/incidents` | Create an incident |
| PATCH | `/api/incidents/:id` | Update incident details |
| PATCH | `/api/incidents/:id/status` | Update incident status |
| GET | `/api/monitoring/alerts` | Run resource monitoring and detect issues |

## Smart Resource Monitoring Workflow

The Smart Resource Monitoring feature checks the stored resource utilization values of registered servers.

The configured threshold for CPU, memory, and disk utilization is 90%.

When a resource reaches or exceeds this threshold:

1. The monitoring service checks the resource utilization.
2. Abnormal resource usage is identified.
3. An alert is generated for the affected server.
4. The application checks for an existing active incident.
5. A new incident is created when an applicable active incident does not already exist.
6. The monitoring result is returned through the API.

This feature demonstrates a basic cloud incident detection and management workflow using simulated infrastructure data.

## Testing and Validation

The following scenarios were manually tested during development:

- Backend health check.
- Successful server retrieval.
- Server creation.
- Incident creation.
- Required field validation.
- Invalid server ID validation.
- Nonexistent server validation.
- Invalid incident severity validation.
- Duplicate active incident prevention.
- Incident status updates.
- Incident acknowledgement.
- Incident resolution.
- Resolution note persistence.
- Automatic resource issue detection.
- Repeated monitoring and active incident checks.
- Frontend and backend integration.
- MongoDB Atlas connectivity.
- Deployed application functionality.

The deployed application was also tested by running Smart Resource Monitoring and verifying the creation of incidents, followed by acknowledgement and resolution.

**Testing note:** These checks were performed manually. This project does not currently include a comprehensive automated test suite.

## AI-Assisted Development – Code0

Code0, a VS Code AI-assisted development extension, was used during the project for code review, debugging assistance, explanations, and suggestions for improving backend logic.

The following activities were performed with Code0:

### 1. Backend Architecture Review
- Reviewed the Express server configuration and backend organization.
- Examined route and controller responsibilities.
- Independently checked the backend source files and API organization.

### 2. Resource Monitoring Logic Review
- Asked Code0 to inspect CPU, memory, and disk utilization checks.
- Reviewed the configured 90% resource threshold.
- Independently checked the monitoring implementation.

### 3. Incident Creation Review
- Examined the flow from resource alerts to incident creation.
- Reviewed the monitoring controller and incident controller.
- Ran Smart Resource Monitoring and verified incident generation.

### 4. Duplicate Active Incident Prevention Review
- Asked Code0 to review the logic for checking existing active incidents.
- Examined how existing Open and Acknowledged incidents are handled.
- Tested repeated monitoring to check for duplicate active incidents.

### 5. Validation and Improvement Review
- Used Code0 to identify possible validation, error-handling, and reliability improvements.
- Reviewed suggestions relating to duplicate prevention, recovery handling, scheduled monitoring, and live telemetry.
- Independently examined the relevant code and tested application functionality.

### Independent Verification

Code0 was used as a review and assistance tool. It did not directly modify the project source files.

Its suggestions were independently reviewed against the implementation. The application was tested through API requests and the deployed frontend, including server retrieval, Smart Resource Monitoring, incident creation, acknowledgement, and resolution.

This approach helped identify both implemented functionality and areas that could be improved in future versions.

## Limitations

- Resource monitoring currently uses simulated data stored in MongoDB.
- The application does not collect live telemetry from AWS, Azure, or Google Cloud.
- Monitoring is initiated through an API request rather than a recurring background scheduler.
- Resource thresholds are currently configured in the backend.
- Production authentication and role-based authorization are not implemented.
- Advanced production-level monitoring and alert notifications are not currently available.

## Future Enhancements

- Integration with live AWS, Azure, and Google Cloud monitoring services.
- Scheduled background resource monitoring.
- Configurable resource thresholds.
- User authentication and role-based access control.
- Historical resource utilization analytics.
- Advanced incident reporting and analytics.
- Automated email and notification alerts.
- Stronger production-level incident reliability.

## Author

**Tanish Nelluri**

B.Tech – Computer Science and Engineering  
KL University

---

**Project:** CloudPulse – Cloud Incident Intelligence Platform  
**Development Approach:** MERN Stack  
**Repository:** https://github.com/tanishnelluri/CloudPulse
