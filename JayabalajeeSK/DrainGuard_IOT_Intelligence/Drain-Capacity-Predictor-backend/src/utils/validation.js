const ALLOWED_SOURCES = ["HARDWARE", "SIMULATION", "MANUAL"];

function toNumber(value, fieldName) {
  const number = Number(value);
  if (!Number.isFinite(number)) throw new Error(`${fieldName} must be a number.`);
  return number;
}

function validateSensorInput(body) {
  const nodeId = String(body.nodeId || "DRAIN-01").trim().toUpperCase();
  const source = String(body.source || "MANUAL").trim().toUpperCase();
  if (!/^DRAIN-\d{2}$/.test(nodeId)) throw new Error("nodeId must use format DRAIN-01.");
  if (!ALLOWED_SOURCES.includes(source)) throw new Error(`source must be one of: ${ALLOWED_SOURCES.join(", ")}.`);

  const waterLevel = toNumber(body.waterLevel, "waterLevel");
  const flowRate = toNumber(body.flowRate, "flowRate");
  const rainIntensity = toNumber(body.rainIntensity, "rainIntensity");
  const riseRate = toNumber(body.riseRate, "riseRate");

  if (waterLevel < 0 || waterLevel > 100) throw new Error("waterLevel must be between 0 and 100.");
  if (flowRate < 0 || flowRate > 100) throw new Error("flowRate must be between 0 and 100 L/min.");
  if (rainIntensity < 0 || rainIntensity > 100) throw new Error("rainIntensity must be between 0 and 100.");
  if (riseRate < 0 || riseRate > 100) throw new Error("riseRate must be between 0 and 100 cm/min.");

  return { nodeId, source, waterLevel, flowRate, rainIntensity, riseRate };
}
module.exports = { validateSensorInput };
