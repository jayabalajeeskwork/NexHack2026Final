const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Drain Capacity Failure Predictor API",
    status: "running",
    time: new Date().toISOString()
  });
});

module.exports = router;
