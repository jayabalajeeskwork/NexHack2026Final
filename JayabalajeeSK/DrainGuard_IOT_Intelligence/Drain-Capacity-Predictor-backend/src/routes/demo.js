const express = require("express");
const router = express.Router();

const store = require("../store");
const { createReading } = require("./readings");
const supabaseService = require("../services/supabaseService");

const scenarios = {
  normal: {
    waterLevel: 25,
    flowRate: 25,
    rainIntensity: 15,
    riseRate: 0.8
  },
  warning: {
    waterLevel: 58,
    flowRate: 17,
    rainIntensity: 60,
    riseRate: 3.5
  },
  critical: {
    waterLevel: 86,
    flowRate: 7,
    rainIntensity: 90,
    riseRate: 7.5
  }
};

async function runScenario(name, res) {
  try {
    const reading = createReading({ ...scenarios[name], nodeId: "DRAIN-01", source: "MANUAL" });

    // Always keep a copy in local memory
    store.addReading(reading);

    // Also save to Supabase when connected
    let databaseRecord = null;

    if (supabaseService.isConnected()) {
      databaseRecord = await supabaseService.insertReading(reading);
    }

    res.json({
      success: true,
      scenario: name,
      data: reading,
      database: databaseRecord ? "supabase" : "in-memory"
    });

  } catch (error) {
    console.error(`POST /api/demo/${name} error:`, error.message);

    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

router.post("/normal", (req, res) => {
  runScenario("normal", res);
});

router.post("/warning", (req, res) => {
  runScenario("warning", res);
});

router.post("/critical", (req, res) => {
  runScenario("critical", res);
});

router.get("/scenarios", (req, res) => {
  res.json({
    success: true,
    data: scenarios
  });
});

module.exports = router;