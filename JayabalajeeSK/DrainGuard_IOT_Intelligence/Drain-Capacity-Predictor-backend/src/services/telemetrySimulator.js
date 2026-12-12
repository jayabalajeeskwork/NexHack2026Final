const { calculateRisk } = require('./riskEngine');
const supabaseService = require('./supabaseService');
const store = require('../store');

const INTERVAL_MS = Math.max(3000, Number(process.env.SIMULATOR_INTERVAL_MS || 10000));
let timer = null;
let tick = 0;

const nodes = {
  'DRAIN-01': { waterLevel: 28, flowRate: 22, rainIntensity: 18, riseRate: 0.8 },
  'DRAIN-02': { waterLevel: 38, flowRate: 18, rainIntensity: 32, riseRate: 1.5 },
  'DRAIN-03': { waterLevel: 58, flowRate: 12, rainIntensity: 58, riseRate: 3.5 },
  'DRAIN-04': { waterLevel: 78, flowRate: 7, rainIntensity: 82, riseRate: 6.2 }
};

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function wave(offset, amplitude, speed = 1) { return Math.sin((tick * speed + offset) / 3) * amplitude; }

function nextValues(nodeId) {
  const b = nodes[nodeId];
  const n = Number(nodeId.slice(-2));
  return {
    nodeId,
    source: 'SIMULATION',
    waterLevel: Math.round(clamp(b.waterLevel + wave(n, 7, 0.8), 5, 96) * 10) / 10,
    flowRate: Math.round(clamp(b.flowRate - wave(n + 1, 3, 0.7), 2, 30) * 10) / 10,
    rainIntensity: Math.round(clamp(b.rainIntensity + wave(n + 2, 10, 0.55), 0, 100) * 10) / 10,
    riseRate: Math.round(clamp(b.riseRate + wave(n + 3, 1.2, 0.9), 0, 10) * 10) / 10
  };
}

async function generateCycle() {
  tick += 1;
  const created = [];
  for (const nodeId of Object.keys(nodes)) {
    const sensorData = nextValues(nodeId);
    const reading = { ...sensorData, ...calculateRisk(sensorData), timestamp: new Date().toISOString() };
    store.addReading(reading);
    if (supabaseService.isConnected()) {
      try { await supabaseService.insertReading(reading); }
      catch (error) { console.error(`[Simulator] Supabase insert failed for ${nodeId}:`, error.message); }
    }
    created.push(reading);
  }
  console.log(`[Simulator] cycle ${tick}: ${created.map(r => `${r.nodeId}=${r.riskLevel}(${r.riskScore})`).join(' | ')}`);
  return created;
}

async function start() {
  if (timer) return false;
  await generateCycle();
  timer = setInterval(() => { generateCycle().catch(err => console.error('[Simulator]', err.message)); }, INTERVAL_MS);
  console.log(`[Simulator] started (${INTERVAL_MS / 1000}s interval)`);
  return true;
}

function stop() {
  if (!timer) return false;
  clearInterval(timer); timer = null;
  console.log('[Simulator] stopped');
  return true;
}

function status() { return { running: Boolean(timer), intervalMs: INTERVAL_MS, tick }; }

module.exports = { start, stop, status, generateCycle };
