# DrainGuard IoT Intelligence
### Smart Drainage Monitoring, Capacity Risk Assessment and Early Warning System

## 1. Project Overview

DrainGuard IoT Intelligence is a smart drainage monitoring and early warning prototype designed to monitor drainage conditions, identify possible blockage or overflow risks, and provide timely alerts through a web-based dashboard.

The system monitors important drainage parameters such as:

- Water Level
- Flow Rate
- Rain Intensity
- Water-Level Rise Rate

Based on these parameters, the backend calculates a risk score, estimates a drain capacity index, identifies the risk level, and provides recommended actions.

The application provides separate access portals for Apartment Management and Municipal Corporation users.

## 2. Objectives

- Monitor multiple drainage nodes through a centralized dashboard.
- Identify abnormal drainage conditions.
- Calculate drainage risk using sensor parameters.
- Display NORMAL, WARNING, and CRITICAL alerts.
- Provide node-wise monitoring and historical readings.
- Support automatic telemetry simulation for demonstration.
- Store sensor readings in Supabase when database integration is enabled.
- Provide separate dashboard views for Apartment and Municipal Corporation portals.

## 3. Key Features

### 3.1 Portal-Based Login

The application provides two portal options:

**Apartment Portal**
- Displays two drainage nodes: DRAIN-01 and DRAIN-02.
- Provides access to monitoring information for apartment-level operations.

**Municipal Corporation Portal**
- Displays four drainage nodes: DRAIN-01, DRAIN-02, DRAIN-03, and DRAIN-04.
- Provides a broader monitoring view for municipal operations.

The current login and account creation functionality is a frontend prototype. Account information is stored in browser local storage and is not a production-grade authentication system.

### 3.2 Drain Node Monitoring

The dashboard displays the available drain nodes with:

- Node ID
- Water level
- Flow rate
- Rain intensity
- Risk score
- Risk status
- Last updated time

### 3.3 Active Alerts

The system identifies nodes with WARNING or CRITICAL risk levels and displays them in a separate Active Alerts module.

Each alert includes:
- Node identification
- Risk level
- Risk score
- Condition description
- Recommended action

### 3.4 Individual Node Details

Users can select a drain node to view its individual monitoring information.

The details include:
- Water level
- Flow rate
- Rain intensity
- Water-level rise rate
- Estimated capacity index
- Risk score
- Current condition
- Recommended action

### 3.5 Graphical Monitoring

The dashboard provides separate graphical views for:

- Water-level trends
- Risk-score trends

The graphs display historical readings for the selected node.

### 3.6 Database History

The Database History module displays recent readings for the selected drain node, including:

- Timestamp
- Node ID
- Data source
- Water level
- Flow rate
- Rain intensity
- Capacity index
- Risk level

### 3.7 Automatic Telemetry Simulation

The backend includes an automatic telemetry simulator for four virtual drainage nodes.

The simulator generates readings at a configurable interval. The default interval is 10 seconds.

The generated readings are processed by the risk calculation engine and stored in the in-memory history. When Supabase is enabled, readings are also inserted into the database.

### 3.8 Fixed Dashboard Layout

The dashboard includes a sidebar for navigating between:

- Nodes
- Active Alerts
- Node Details
- Graphs
- Database History

The dashboard content scrolls independently while the main application layout remains fixed.

## 4. Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js

### Backend
- Node.js
- Express.js
- REST API
- CORS
- dotenv

### Database
- Supabase
- PostgreSQL

### Development Tools
- Visual Studio Code
- Node.js
- npm
- Web Browser
- VS Code Live Server Extension

## 5. Project Architecture

The project follows a frontend-backend architecture.

## 6. Project Folder Structure

```text
DrainGuard_IOT_Intelligence/
│
├── README.md
├── package-lock.json
│
├── Drain-Capacity-Predictor-frontend/
│   ├── login.html
│   ├── login.css
│   ├── login.js
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── README.md
│
├── Drain-Capacity-Predictor-backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── config.js
│   │   ├── store.js
│   │   │
│   │   ├── routes/
│   │   │   ├── health.js
│   │   │   ├── readings.js
│   │   │   ├── simulator.js
│   │   │   └── demo.js
│   │   │
│   │   ├── services/
│   │   │   ├── riskEngine.js
│   │   │   ├── telemetrySimulator.js
│   │   │   └── supabaseService.js
│   │   │
│   │   └── utils/
│   │       └── validation.js
│   │
│   ├── supabase/
│   │   ├── schema.sql
│   │   └── multi_node_upgrade.sql
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   ├── .env.example
│   └── README.md
│
├── STAGE2-INSTRUCTIONS.txt
└── STAGE3-INSTRUCTIONS.txt
```

## 7. System Requirements

Install the following before running the project:

- Node.js 18 or later
- npm
- Visual Studio Code
- Google Chrome or another modern browser
- Internet connection for loading the Chart.js library through its CDN

Supabase is optional. The backend can run in demo mode using in-memory storage.

## 8. Installation and Setup

### Step 1: Extract the Project

Extract the downloaded project ZIP file.

Open the extracted `DrainGuard_IOT_Intelligence` folder in Visual Studio Code.

### Step 2: Configure the Backend

Open the terminal in Visual Studio Code.

Navigate to the backend folder:

```bash
cd Drain-Capacity-Predictor-backend
```

Install the required dependencies:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

You can use `.env.example` as the reference.

Example configuration for demo mode:

```env
PORT=3000
NODE_ENV=development

SUPABASE_URL=
SUPABASE_ANON_KEY=

USE_SUPABASE=false

AUTO_START_SIMULATOR=true
SIMULATOR_INTERVAL_MS=10000
```

For demo mode, Supabase credentials are not required.

### Step 4: Start the Backend Server

Run:

```bash
npm start
```

The backend server starts at:

```text
http://localhost:3000
```

The automatic telemetry simulator starts when `AUTO_START_SIMULATOR=true`.

### Step 5: Start the Frontend

Open another terminal or use the VS Code Live Server extension.

Navigate to:

```text
Drain-Capacity-Predictor-frontend
```

Right-click `login.html` and select:

**Open with Live Server**

The login page will open in your browser.

Select either Apartment or Municipal Corporation and proceed to create an account or sign in.

After successful sign-in, the dashboard opens.

Keep the backend terminal running while using the dashboard.

## 9. Supabase Database Setup

Supabase is used for persistent storage of sensor readings.

### Step 1: Create a Supabase Project

1. Open https://supabase.com/
2. Create or sign in to your account.
3. Create a new project.
4. Open the SQL Editor.

### Step 2: Create the Database Table

Open the file:

```text
Drain-Capacity-Predictor-backend/supabase/schema.sql
```

Copy its SQL contents into the Supabase SQL Editor and execute the query.

The project uses a table named:

```text
sensor_readings
```

The table stores:

- id
- node_id
- source
- water_level
- flow_rate
- rain_intensity
- rise_rate
- capacity
- risk_level
- risk_score
- reason
- recommended_action
- created_at

### Step 3: Configure Supabase Credentials

Update the backend `.env` file:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

USE_SUPABASE=true
```

Use the appropriate Supabase project credentials.

Configure suitable database permissions and Row Level Security policies before exposing the application to untrusted users.

### Step 4: Restart the Backend

Stop the backend server and run:

```bash
npm start
```

When Supabase is correctly configured, new readings can be stored in the `sensor_readings` table.

## 10. Risk Calculation Methodology

The backend uses an explainable rule-based risk calculation engine.

It considers four input parameters:

1. Water Level
2. Flow Rate
3. Rain Intensity
4. Water-Level Rise Rate

The risk score is calculated using the following weighted formula:

```text
Risk Score =
(Water Score × 0.35)
+ (Flow Score × 0.30)
+ (Rain Score × 0.15)
+ (Rise Score × 0.20)
```

The calculated score is classified into three risk levels:

| Risk Score | Risk Level |
|---|---|
| 0–39 | NORMAL |
| 40–69 | WARNING |
| 70–100 | CRITICAL |

The backend also calculates an estimated remaining drain capacity index.

The capacity value is a prototype index based on the monitored parameters. It is not a certified physical measurement of actual drainage capacity.

### Recommended Actions

**NORMAL**
- Continue monitoring.

**WARNING**
- Inspect the drain.
- Monitor the drainage trend closely.

**CRITICAL**
- Inspect and clear the drain immediately.
- Issue a local warning.

## 11. Backend API Endpoints

The backend exposes the following REST API endpoints.

### Health Check

```http
GET /api/health
```

Checks whether the backend is running.

### Latest Reading

```http
GET /api/readings/latest
```

Returns the latest available reading.

### Recent Readings

```http
GET /api/readings?limit=20
```

Returns recent sensor readings.

To filter by node:

```http
GET /api/readings?limit=20&nodeId=DRAIN-01
```

### Latest Readings by Node

```http
GET /api/readings/nodes/latest
```

Returns the latest reading for each available node.

### Submit Sensor Reading

```http
POST /api/readings
```

Example JSON request:

```json
{
  "waterLevel": 72,
  "flowRate": 12,
  "rainIntensity": 85,
  "riseRate": 4.2
}
```

The backend validates the input, calculates risk, and stores the generated reading.

### Demo Reading Endpoints

```http
POST /api/demo/normal
POST /api/demo/warning
POST /api/demo/critical
```

These endpoints generate sample readings for demonstration.

### Simulator Endpoints

```http
GET  /api/simulator/status
POST /api/simulator/start
POST /api/simulator/stop
POST /api/simulator/cycle
```

These endpoints provide control over the automatic telemetry simulator.

## 12. Automatic Telemetry Simulation

The backend simulates four virtual drainage nodes:

| Node ID | Simulation Profile |
|---|---|
| DRAIN-01 | Mostly normal |
| DRAIN-02 | Normal with mild variation |
| DRAIN-03 | Warning-prone |
| DRAIN-04 | Critical-prone |

The simulator generates readings every 10 seconds by default.

The dashboard retrieves updated information from the backend every 5 seconds.

**Important:** The current node readings are generated by software simulation. Physical ESP32 sensor integration is not included in this current prototype.

## 13. Testing the Application

After starting the backend, test the following URL:

```text
http://localhost:3000/
```

Health check:

```text
http://localhost:3000/api/health
```

Simulator status:

```text
http://localhost:3000/api/simulator/status
```

Latest readings for all nodes:

```text
http://localhost:3000/api/readings/nodes/latest
```

Then open the frontend using Live Server.

Verify the following:

1. Login page loads successfully.
2. Apartment and Municipal Corporation portals are available.
3. Account creation and sign-in work in the same browser.
4. Apartment portal displays two nodes.
5. Municipal Corporation portal displays four nodes.
6. Active alerts are displayed separately.
7. Selecting a node opens its individual details.
8. Water-level and risk-score graphs are displayed.
9. Database history displays available readings.
10. Backend connection status is visible.

## 14. Limitations and Future Enhancements

### Current Prototype Limitations

- Sensor readings are generated through a software simulator.
- Physical ESP32 and sensor integration is not yet included.
- Risk calculation uses a rule-based algorithm, not a trained machine learning model.
- The capacity value is an estimated prototype index.
- Login and account creation use browser local storage and are not secure production authentication.
- Apartment and Municipal Corporation node filtering is implemented in the frontend dashboard. The backend simulator continues to generate readings for all four nodes.
- Supabase persistence requires correct project credentials and database configuration.

### Future Enhancements

- Integrate ESP32 with real drainage sensors.
- Add ultrasonic water-level sensors.
- Add water-flow monitoring sensors.
- Integrate rainfall sensors.
- Implement secure user authentication and role-based backend authorization.
- Implement separate node access and permissions for apartment and municipal users.
- Develop machine learning models using collected sensor data.
- Add SMS and email alerts.
- Integrate GPS-based drain location mapping.
- Deploy the backend and frontend to cloud infrastructure.
- Improve predictive maintenance and historical analytics.

## 15. Project Workflow Summary

1. The user opens the DrainGuard application.
2. The user selects Apartment or Municipal Corporation.
3. The user creates an account or signs in.
4. The frontend opens the appropriate dashboard view.
5. The backend simulator generates drainage telemetry for four virtual nodes.
6. Sensor parameters are processed by the risk calculation engine.
7. The backend calculates risk score, capacity index, risk level, and recommended action.
8. Readings are stored in memory and optionally in Supabase.
9. The frontend retrieves the latest readings periodically.
10. Users view nodes, alerts, individual node details, graphs, and database history.

## 16. Conclusion

DrainGuard IoT Intelligence demonstrates a smart drainage monitoring and early warning prototype using a web-based dashboard, Node.js backend, rule-based risk calculation, automatic telemetry simulation, and optional Supabase database integration.

The system aims to support early identification of abnormal drainage conditions and provide useful monitoring information for apartment management and municipal operations.

The current implementation provides a foundation for future integration with physical IoT sensors, secure authentication, and advanced predictive analytics.

---

**Project Name:** DrainGuard IoT Intelligence  
**Project Type:** IoT-Based Smart Drainage Monitoring and Early Warning Prototype  
**Frontend:** HTML, CSS, JavaScript, Chart.js  
**Backend:** Node.js, Express.js  
**Database:** Supabase / PostgreSQL  
**Data Mode:** Software Telemetry Simulation with Optional Database Persistence