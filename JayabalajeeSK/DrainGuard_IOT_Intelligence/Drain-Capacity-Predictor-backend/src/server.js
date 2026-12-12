const express = require("express");
const cors = require("cors");

const config = require("./config");
const healthRouter = require("./routes/health");
const { router: readingsRouter } = require("./routes/readings");
const demoRouter = require("./routes/demo");
const simulatorRouter = require("./routes/simulator");
const telemetrySimulator = require("./services/telemetrySimulator");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Drain Capacity Failure Predictor Backend is running!",
    version: "1.0.0"
  });
});

app.use("/api/health", healthRouter);
app.use("/api/readings", readingsRouter);
app.use("/api/demo", demoRouter);
app.use("/api/simulator", simulatorRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

app.listen(config.port, () => {
  console.log("==============================================");
  console.log(" Drain Capacity Failure Predictor Backend");
  console.log("==============================================");
  console.log(`Server: http://localhost:${config.port}`);
  console.log(`Health: http://localhost:${config.port}/api/health`);
  console.log(`Supabase: ${config.useSupabase ? "enabled" : "disabled/demo mode"}`);
  console.log("==============================================");

  if (String(process.env.AUTO_START_SIMULATOR || "true").toLowerCase() === "true") {
    telemetrySimulator.start().catch((error) => console.error("Simulator startup error:", error.message));
  }
});
