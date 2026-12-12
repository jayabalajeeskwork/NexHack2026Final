const express = require('express');
const router = express.Router();
const simulator = require('../services/telemetrySimulator');

router.get('/status', (req, res) => res.json({ success: true, ...simulator.status() }));
router.post('/start', async (req, res) => {
  try { const started = await simulator.start(); res.json({ success: true, message: started ? 'Telemetry simulator started.' : 'Telemetry simulator is already running.', ...simulator.status() }); }
  catch (error) { res.status(500).json({ success: false, error: error.message }); }
});
router.post('/stop', (req, res) => { const stopped = simulator.stop(); res.json({ success: true, message: stopped ? 'Telemetry simulator stopped.' : 'Telemetry simulator is already stopped.', ...simulator.status() }); });
router.post('/cycle', async (req, res) => {
  try { const data = await simulator.generateCycle(); res.status(201).json({ success: true, count: data.length, data }); }
  catch (error) { res.status(500).json({ success: false, error: error.message }); }
});
module.exports = router;
