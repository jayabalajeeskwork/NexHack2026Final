/**
 * MEGH-DRISHTI 2.0 — Central API Service Layer
 * 
 * This module abstracts data fetching and mutation. It currently serves
 * structured mock data and includes explicit FastAPI endpoint signatures
 * so it can be swapped with real HTTP clients (e.g. axios / fetch) seamlessly.
 */

import {
  SYSTEM_STATUS,
  ROAD_SEGMENTS,
  ALERTS_DATA,
  PENDING_VERIFICATIONS,
  SUBMITTED_VERIFICATIONS,
  MESH_NODES,
  NER_STATE_RISK_SUMMARY,
  RISK_TREND_DATA,
  RAIN_RISK_CORRELATION
} from '../data/mockData';

const SIMULATED_LATENCY_MS = 150;

const delay = (ms = SIMULATED_LATENCY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch high-level system telemetry & status
 * FastAPI Endpoint: GET /api/v1/system/status
 */
export async function getSystemStatus() {
  await delay();
  return { ...SYSTEM_STATUS };
}

/**
 * Fetch dashboard KPI metrics
 * FastAPI Endpoint: GET /api/v1/dashboard/kpis
 */
export async function getDashboardStats() {
  await delay();
  const totalSegments = ROAD_SEGMENTS.length;
  const safeRoads = ROAD_SEGMENTS.filter(r => r.riskCategory === 'SAFE').length;
  const highRisk = ROAD_SEGMENTS.filter(r => r.riskCategory === 'HIGH').length;
  const criticalRisk = ROAD_SEGMENTS.filter(r => r.riskCategory === 'CRITICAL').length;
  const moderateRisk = ROAD_SEGMENTS.filter(r => r.riskCategory === 'MODERATE').length;
  const activeAlerts = ALERTS_DATA.filter(a => a.status === 'ACTIVE').length;
  const pendingVerifications = PENDING_VERIFICATIONS.length;

  return {
    totalSegments,
    safeRoads,
    moderateRisk,
    highRisk,
    criticalRisk,
    activeAlerts,
    pendingVerifications,
    totalMonitoredKm: 896.1,
    highRiskKm: 270.4,
    criticalRiskKm: 78.4
  };
}

/**
 * Fetch all monitored road segments in North Eastern Region
 * FastAPI Endpoint: GET /api/v1/roads
 * Query params: { state?: string, riskCategory?: string, search?: string }
 */
export async function getRoadRisks(filters = {}) {
  await delay();
  let roads = [...ROAD_SEGMENTS];

  if (filters.state && filters.state !== 'ALL') {
    roads = roads.filter(r => r.state.toLowerCase() === filters.state.toLowerCase());
  }

  if (filters.riskCategory && filters.riskCategory !== 'ALL') {
    roads = roads.filter(r => r.riskCategory === filters.riskCategory);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    roads = roads.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.highwayNo.toLowerCase().includes(q) ||
      r.district.toLowerCase().includes(q) ||
      r.state.toLowerCase().includes(q)
    );
  }

  return roads;
}

/**
 * Fetch full dossier for a specific road corridor
 * FastAPI Endpoint: GET /api/v1/roads/{id}
 */
export async function getRoadDetails(roadId) {
  await delay();
  const road = ROAD_SEGMENTS.find(r => r.id === roadId);
  if (!road) {
    throw new Error(`Road with ID ${roadId} not found`);
  }
  return { ...road };
}

/**
 * Fetch real-time alerts & incident events
 * FastAPI Endpoint: GET /api/v1/alerts
 * Query params: { severity?: string, status?: string }
 */
export async function getAlerts(filters = {}) {
  await delay();
  let alerts = [...ALERTS_DATA];

  if (filters.severity && filters.severity !== 'ALL') {
    alerts = alerts.filter(a => a.severity === filters.severity);
  }

  if (filters.status && filters.status !== 'ALL') {
    alerts = alerts.filter(a => a.status === filters.status);
  }

  return alerts;
}

/**
 * Acknowledge or update an alert
 * FastAPI Endpoint: PATCH /api/v1/alerts/{id}/status
 */
export async function updateAlertStatus(alertId, newStatus) {
  await delay();
  const alert = ALERTS_DATA.find(a => a.id === alertId);
  if (alert) {
    alert.status = newStatus;
  }
  return alert;
}

/**
 * Fetch pending field verification tasks
 * FastAPI Endpoint: GET /api/v1/verifications/pending
 */
export async function getPendingVerifications() {
  await delay();
  return [...PENDING_VERIFICATIONS];
}

/**
 * Fetch verified ground-truth field records
 * FastAPI Endpoint: GET /api/v1/verifications/history
 */
export async function getSubmittedVerifications() {
  await delay();
  return [...SUBMITTED_VERIFICATIONS];
}

/**
 * Submit field worker verification report
 * FastAPI Endpoint: POST /api/v1/verifications/submit
 * Body: { roadId, coordinates, roadStatus, severity, description, photoUrl, inspectorName }
 */
export async function submitFieldVerification(payload) {
  await delay(300);
  const newRecord = {
    id: `VER-LOG-${Date.now().toString().slice(-4)}`,
    roadId: payload.roadId,
    roadName: payload.roadName || 'Verified Road Corridor',
    inspectorName: payload.inspectorName || 'Field Agent (Active Session)',
    timestamp: new Date().toISOString(),
    timeAgo: 'Just now',
    coordinates: payload.coordinates || [27.0500, 88.4667],
    roadStatus: payload.roadStatus,
    severity: payload.severity,
    aiAccuracyRating: 'GROUND_TRUTH_VERIFIED',
    description: payload.description,
    photoUrl: payload.photoUrl || 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80',
    meshRelayed: payload.relayedViaMesh || false,
    actionTaken: payload.actionTaken || 'Flagged for emergency highway diversion.'
  };

  // Prepend to local mock collection
  SUBMITTED_VERIFICATIONS.unshift(newRecord);
  return newRecord;
}

/**
 * Fetch BLE + ESP32 mesh nodes topology and network status
 * FastAPI Endpoint: GET /api/v1/mesh/nodes
 */
export async function getMeshStatus() {
  await delay();
  return {
    nodes: [...MESH_NODES],
    networkStats: {
      internetStatus: 'OFFLINE_SIMULATED',
      meshActive: true,
      connectedNodes: MESH_NODES.length,
      packetsQueued: 3,
      lastSync: '2 min ago',
      channelFreq: '2.4 GHz ISM / BLE 5.0 Long Range'
    }
  };
}

/**
 * Send test alert packet through Bluetooth Mesh
 * FastAPI Endpoint: POST /api/v1/mesh/dispatch-packet
 */
export async function dispatchMeshPacket(packetData) {
  await delay(250);
  return {
    success: true,
    packetId: `PKT-${Date.now().toString().slice(-6)}`,
    hops: ['NODE-FLD-101', 'NODE-ESP-01', 'NODE-ESP-02', 'NODE-AUTH-01'],
    latencyMs: 142,
    timestamp: new Date().toISOString()
  };
}

/**
 * Fetch multi-dimensional analytics for reports
 * FastAPI Endpoint: GET /api/v1/analytics/summary
 */
export async function getAnalytics() {
  await delay();
  return {
    stateRiskSummary: [...NER_STATE_RISK_SUMMARY],
    riskTrend: [...RISK_TREND_DATA],
    rainRiskCorrelation: [...RAIN_RISK_CORRELATION],
    modelMetrics: {
      precision: '94.2%',
      recall: '91.8%',
      f1Score: '93.0%',
      verifiedMatchRate: '92.6%',
      falsePositiveRate: '5.8%'
    }
  };
}
