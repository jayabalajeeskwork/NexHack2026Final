const express = require("express");
const router = express.Router();

const { calculateRisk } = require("../services/riskEngine");
const supabaseService = require("../services/supabaseService");
const store = require("../store");
const { validateSensorInput } = require("../utils/validation");

function createReading(input) {
  const sensorData = validateSensorInput(input);
  const risk = calculateRisk(sensorData);

  return {
    ...sensorData,
    ...risk,
    timestamp: new Date().toISOString()
  };
}

router.post("/", async (req, res) => {
  try {
    const reading = createReading(req.body);
    store.addReading(reading);

    let databaseRecord = null;
    if (supabaseService.isConnected()) {
      databaseRecord = await supabaseService.insertReading(reading);
    }

    res.status(201).json({
      success: true,
      data: reading,
      database: databaseRecord ? "supabase" : "in-memory"
    });
  } catch (error) {
    console.error("POST /api/readings error:", error.message);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const requestedLimit = Number(req.query.limit || 20);
    const nodeId = req.query.nodeId ? String(req.query.nodeId).toUpperCase() : null;
    const limit = Math.max(1, Math.min(100, requestedLimit));

    let data = null;

    if (supabaseService.isConnected()) {
      data = await supabaseService.getRecentReadings(limit, nodeId);
    }

    if (!data) {
      data = store.getRecent(limit, nodeId);
    }

    res.json({
      success: true,
      count: data.length,
      data
    });
  } catch (error) {
    console.error("GET /api/readings error:", error.message);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get("/latest", async (req, res) => {
  const nodeId = req.query.nodeId ? String(req.query.nodeId).toUpperCase() : null;
  let latest = null;
  if (supabaseService.isConnected()) latest = await supabaseService.getLatestReading(nodeId);
  if (!latest) latest = store.getLatest(nodeId);

  res.json({
    success: true,
    data: latest
  });
});

router.get("/nodes/latest", async (req, res) => {
  try {
    let data = null;
    if (supabaseService.isConnected()) data = await supabaseService.getLatestByNode();
    if (!data || Object.keys(data).length === 0) data = store.getLatestByNode();
    res.json({ success: true, count: Object.keys(data).length, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = { router, createReading };
