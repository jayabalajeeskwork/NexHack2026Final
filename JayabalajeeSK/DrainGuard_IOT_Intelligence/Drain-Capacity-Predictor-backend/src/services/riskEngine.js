function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/*
  Prototype risk engine.

  This is intentionally transparent rather than ML-based.
  It combines four live measurements to estimate deterioration.
*/
function calculateRisk({ waterLevel, flowRate, rainIntensity, riseRate }) {
  // 0 = healthy, 100 = severe condition.
  const waterScore = clamp(waterLevel, 0, 100);

  // Prototype assumes ~30 L/min is healthy maximum flow.
  // Low flow is treated as a possible drainage restriction.
  const flowScore = clamp((1 - clamp(flowRate, 0, 30) / 30) * 100, 0, 100);

  const rainScore = clamp(rainIntensity, 0, 100);

  // 0–10 cm/min is used only as a prototype demo scale.
  const riseScore = clamp((riseRate / 10) * 100, 0, 100);

  const score = Math.round(
    waterScore * 0.35 +
    flowScore * 0.30 +
    rainScore * 0.15 +
    riseScore * 0.20
  );

  // Estimated remaining capacity for the prototype.
  // It is an index, not a physical engineering measurement.
  const capacity = Math.round(
    clamp(
      100 -
        (waterLevel * 0.45 +
          (100 - clamp(flowRate / 30 * 100, 0, 100)) * 0.30 +
          rainIntensity * 0.10 +
          riseScore * 0.15),
      0,
      100
    )
  );

  let riskLevel;
  let reason;
  let recommendedAction;

  if (score >= 70) {
    riskLevel = "CRITICAL";
    reason = "Water is rising rapidly and/or drainage flow is insufficient for the current conditions.";
    recommendedAction = "Inspect and clear the drain immediately; issue a local warning.";
  } else if (score >= 40) {
    riskLevel = "WARNING";
    reason = "Drainage conditions are deteriorating. Water level, flow, rainfall, or rise rate is abnormal.";
    recommendedAction = "Inspect the drain and monitor the trend closely.";
  } else {
    riskLevel = "NORMAL";
    reason = "Drainage conditions are currently within the prototype's normal operating range.";
    recommendedAction = "Continue monitoring.";
  }

  return {
    capacity,
    riskLevel,
    riskScore: score,
    reason,
    recommendedAction
  };
}

module.exports = { calculateRisk };
