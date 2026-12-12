const { createClient } = require("@supabase/supabase-js");
const config = require("../config");

let supabase = null;

function normalizeReading(row) {
  if (!row) return row;
  return {
    nodeId: row.nodeId ?? row.node_id ?? "DRAIN-01",
    source: row.source ?? "SIMULATION",
    waterLevel: row.waterLevel ?? row.water_level,
    flowRate: row.flowRate ?? row.flow_rate,
    rainIntensity: row.rainIntensity ?? row.rain_intensity,
    riseRate: row.riseRate ?? row.rise_rate,
    capacity: row.capacity,
    riskLevel: row.riskLevel ?? row.risk_level,
    riskScore: row.riskScore ?? row.risk_score,
    reason: row.reason,
    recommendedAction: row.recommendedAction ?? row.recommended_action,
    timestamp: row.timestamp ?? row.created_at
  };
}

if (config.useSupabase && config.supabaseUrl && config.supabaseKey) {
  supabase = createClient(config.supabaseUrl, config.supabaseKey);
}

async function insertReading(reading) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("sensor_readings")
    .insert([{
      node_id: reading.nodeId,
      source: reading.source,
      water_level: reading.waterLevel,
      flow_rate: reading.flowRate,
      rain_intensity: reading.rainIntensity,
      rise_rate: reading.riseRate,
      capacity: reading.capacity,
      risk_level: reading.riskLevel,
      risk_score: reading.riskScore,
      reason: reading.reason,
      recommended_action: reading.recommendedAction
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

async function getRecentReadings(limit = 20, nodeId = null) {
  if (!supabase) return null;

  let query = supabase.from("sensor_readings").select("*").order("created_at", { ascending: false }).limit(limit);
  if (nodeId) query = query.eq("node_id", nodeId);
  const { data, error } = await query;

  if (error) throw error;
  return (data || []).map(normalizeReading);
}

async function getLatestReading(nodeId = null) {
  if (!supabase) return null;
  let query = supabase.from("sensor_readings").select("*").order("created_at", { ascending: false }).limit(1);
  if (nodeId) query = query.eq("node_id", nodeId);
  const { data, error } = await query;
  if (error) throw error;
  return normalizeReading(data?.[0] || null);
}

async function getLatestByNode() {
  if (!supabase) return null;
  const { data, error } = await supabase.from("sensor_readings").select("*").order("created_at", { ascending: false }).limit(200);
  if (error) throw error;
  const latest = {};
  for (const row of data || []) {
    const key = row.node_id || "DRAIN-01";
    if (!latest[key]) latest[key] = normalizeReading(row);
  }
  return latest;
}

module.exports = {
  insertReading,
  getRecentReadings,
  getLatestReading,
  getLatestByNode,
  isConnected: () => Boolean(supabase)
};
