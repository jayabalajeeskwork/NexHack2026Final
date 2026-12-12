const readings = [];
const MAX_READINGS = 500;

function addReading(reading) {
  readings.unshift(reading);
  if (readings.length > MAX_READINGS) readings.pop();
  return reading;
}

function getLatest(nodeId = null) {
  if (!nodeId) return readings[0] || null;
  return readings.find((reading) => reading.nodeId === nodeId) || null;
}

function getLatestByNode() {
  const latest = {};
  for (const reading of readings) {
    if (!latest[reading.nodeId]) latest[reading.nodeId] = reading;
  }
  return latest;
}

function getRecent(limit = 20, nodeId = null) {
  const source = nodeId ? readings.filter((r) => r.nodeId === nodeId) : readings;
  return source.slice(0, limit);
}

module.exports = { addReading, getLatest, getLatestByNode, getRecent };
