/**
 * MEGH-DRISHTI 2.0 — Local API Server (Port 8000)
 * 
 * Provides live HTTP endpoints identical to the FastAPI backend,
 * enabling immediate end-to-end testing with curl or the React frontend.
 */

const http = require('http');
const url = require('url');

const PORT = 8000;

// Shared Mock Data matching mockData.js & schemas
let ROADS = [
  {
    id: 'NER-SK-NH10',
    name: 'NH-10 (Sevoke - Teesta - Gangtok Corridor)',
    shortName: 'NH-10 Sevoke - Gangtok',
    highwayNo: 'NH-10',
    state: 'Sikkim',
    district: 'Pakyong & East Sikkim',
    lengthKm: 78.4,
    centerCoords: [27.2038, 88.5284],
    path: [
      [26.8833, 88.4667],
      [26.9667, 88.4833],
      [27.0500, 88.4667],
      [27.1167, 88.5000],
      [27.1833, 88.5167],
      [27.2667, 88.5500],
      [27.3300, 88.6167]
    ],
    riskScore: 92,
    riskCategory: 'CRITICAL',
    recommendedAction: 'AVOID',
    lastUpdated: '12 min ago',
    elevation: '1,437m',
    summary: 'Massive debris flow triggered near 29th Mile / Seti Jhora. Severe subgrade washout following 142mm antecedent precipitation.',
    factors: {
      rainfall: { value: '142 mm / 24hr', score: 95, weight: '30%', status: 'Severe Cloudburst' },
      sarMovement: { value: '18.4 mm/week', score: 92, weight: '30%', status: 'Extreme Slope Displacement' },
      terrainSlope: { value: '54° angle', score: 88, weight: '15%', status: 'Steep Escarpment' },
      historicalFailures: { value: '14 incidents / 3yr', score: 90, weight: '15%', status: 'Chronic Sinking Zone' },
      fieldReports: { value: '3 Active Reports', score: 95, weight: '10%', status: 'Road Blocked / Washout' }
    },
    telemetry: {
      porePressure: '7.8 kPa (Crit)',
      vibrationFreq: '14.2 Hz (Micro-tremor)',
      soilSaturation: '96%',
      trafficHaltCount: '240+ vehicles stranded'
    },
    alternativeRoute: {
      name: 'Via Lava - Algarah - Reshi Corridor (NH-717A)',
      extraKm: '+34 km',
      extraTime: '+1 hr 45 min',
      condition: 'Clear, light fog'
    },
    timeline: [
      { time: '04:15 AM', title: 'Precipitation Threshold Exceeded', desc: 'Rain gauge crossed 110mm saturation trigger.', type: 'hazard' },
      { time: '05:30 AM', title: 'Sentinel-1 SAR InSAR Processing', desc: 'Interferometric coherence loss flagged 18mm displacement.', type: 'ai' },
      { time: '05:42 AM', title: 'AI Risk Engine Flagged 92/100', desc: 'Critical risk category generated automatically.', type: 'ai' },
      { time: '06:05 AM', title: 'Autonomous Alert Broadcast', desc: 'SMS/App advisory pushed to Sikkim Traffic Police & BRO.', type: 'alert' },
      { time: '06:30 AM', title: 'Offline Mesh Packet Dispatched', desc: 'ESP32 node relay transmitted roadblock warning to field units.', type: 'mesh' },
      { time: '07:10 AM', title: 'Field Ground Truth Verified', desc: 'BRO Officer P. Bhutia logged 40m roadbed subsidence.', type: 'field' }
    ]
  },
  {
    id: 'NER-NL-NH29',
    name: 'NH-29 (Dimapur - Chumukedima - Kohima)',
    shortName: 'NH-29 Dimapur - Kohima',
    highwayNo: 'NH-29',
    state: 'Nagaland',
    district: 'Dimapur & Kohima',
    lengthKm: 68.2,
    centerCoords: [25.7500, 93.9000],
    path: [
      [25.9080, 93.7270],
      [25.8450, 93.7800],
      [25.7800, 93.8300],
      [25.7100, 93.9100],
      [25.6700, 94.1000]
    ],
    riskScore: 84,
    riskCategory: 'HIGH',
    recommendedAction: 'REROUTE',
    lastUpdated: '24 min ago',
    elevation: '1,260m',
    summary: 'Active rockfall and soil creep between Phesama and Dzüdza bridge. Mudslide partially blocking single lane.',
    factors: {
      rainfall: { value: '88 mm / 24hr', score: 82, weight: '30%', status: 'Heavy Continuous Rain' },
      sarMovement: { value: '11.2 mm/week', score: 86, weight: '30%', status: 'Significant Progressive Creep' },
      terrainSlope: { value: '46° angle', score: 80, weight: '15%', status: 'Shear-prone Shale' },
      historicalFailures: { value: '9 incidents / 3yr', score: 85, weight: '15%', status: 'Recurring Monsoonal Slump' },
      fieldReports: { value: '2 Active Reports', score: 88, weight: '10%', status: 'Partial Lane Obstruction' }
    },
    telemetry: {
      porePressure: '5.9 kPa',
      vibrationFreq: '8.7 Hz',
      soilSaturation: '84%',
      trafficHaltCount: 'Single-file slow crawl'
    },
    alternativeRoute: {
      name: 'Via Niuland - Kohima Bypass Road',
      extraKm: '+21 km',
      extraTime: '+55 min',
      condition: 'Slow moving, accessible to 4x4'
    },
    timeline: [
      { time: '06:10 AM', title: 'IMD Rain Alert Raised', desc: 'Precipitation rate 14mm/hr recorded at Chumukedima.', type: 'hazard' },
      { time: '07:20 AM', title: 'AI Risk Engine Calculation', desc: 'Assigned risk index of 84 (High Risk).', type: 'ai' }
    ]
  }
];

let ALERTS = [
  {
    id: 'ALT-2026-089',
    roadId: 'NER-SK-NH10',
    roadName: 'NH-10 (Sevoke - Gangtok)',
    location: '29th Mile / Seti Jhora, Pakyong, Sikkim',
    coordinates: [27.0500, 88.4667],
    severity: 'CRITICAL',
    type: 'Landslide Risk',
    riskScore: 92,
    cause: 'InSAR 18.4mm slope displacement + 142mm antecedent cloudburst',
    status: 'ACTIVE',
    recommendedAction: 'AVOID',
    time: '12 min ago',
    timestamp: '2026-09-04T16:28:00Z',
    dispatchStatus: 'FIELD_DISPATCHED',
    meshBroadcast: 'BROADCAST_ACTIVE'
  }
];

let VERIFICATIONS = [
  {
    id: 'VER-LOG-094',
    roadId: 'NER-SK-NH10',
    roadName: 'NH-10 (Sevoke - Gangtok)',
    inspectorName: 'Prem Bhutia (BRO JE-Civil)',
    timestamp: '2026-09-04T07:10:00Z',
    timeAgo: '42 min ago',
    coordinates: [27.0512, 88.4681],
    roadStatus: 'Landslide',
    severity: 'CRITICAL',
    aiAccuracyRating: 'MATCHED_PREDICTION',
    description: 'Confirmed complete breach of retaining crib wall. Approximately 40 meters washed away.',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80',
    meshRelayed: true,
    actionTaken: 'Road barriered at Rangpo. Rerouted to NH-717A.'
  }
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  res.setHeader('Content-Type', 'application/json');

  // Router
  if (method === 'GET' && pathname === '/api/v1/system/status') {
    res.writeHead(200);
    res.end(JSON.stringify({
      aiEngine: { status: 'ONLINE', latency: '42ms', model: 'Ensemble XGB-InSAR v2.4' },
      satelliteData: { status: 'AVAILABLE', pass: 'Sentinel-1B IW (Ascending)', lastSync: '18 min ago' },
      weatherData: { status: 'LIVE', source: 'IMD Doppler Radar & ERA5', rainCoverage: '84%' },
      backend: { status: 'CONNECTED', url: `http://localhost:${PORT}/api/v1` },
      offlineMesh: { status: 'ACTIVE', protocol: 'ESP-BLE Mesh v1.2', activeNodes: 8, pendingSync: 3 }
    }));
  } else if (method === 'GET' && pathname === '/api/v1/roads') {
    res.writeHead(200);
    res.end(JSON.stringify(ROADS));
  } else if (method === 'GET' && pathname.startsWith('/api/v1/roads/')) {
    const id = pathname.split('/').pop();
    const road = ROADS.find(r => r.id === id) || ROADS[0];
    res.writeHead(200);
    res.end(JSON.stringify(road));
  } else if (method === 'GET' && pathname === '/api/v1/alerts') {
    res.writeHead(200);
    res.end(JSON.stringify(ALERTS));
  } else if (method === 'GET' && pathname === '/api/v1/verifications/history') {
    res.writeHead(200);
    res.end(JSON.stringify(VERIFICATIONS));
  } else if (method === 'GET' && pathname === '/api/v1/mesh/status') {
    res.writeHead(200);
    res.end(JSON.stringify({
      nodes: [
        { id: 'NODE-ESP-01', name: 'Teesta Gorge Relay Alpha', type: 'RELAY_NODE', status: 'ONLINE', battery: '94%', rssi: '-64 dBm' },
        { id: 'NODE-ESP-02', name: 'Rangpo Gateway Node', type: 'GATEWAY_NODE', status: 'ONLINE', battery: '100%', rssi: '-52 dBm' }
      ],
      networkStats: {
        internetStatus: 'OFFLINE_FALLBACK',
        meshActive: true,
        connectedNodes: 8,
        packetsQueued: 3,
        lastSync: '2 min ago'
      }
    }));
  } else if (method === 'GET' && pathname === '/api/v1/analytics/summary') {
    res.writeHead(200);
    res.end(JSON.stringify({
      modelMetrics: { precision: '94.2%', recall: '91.8%', f1Score: '93.0%', verifiedMatchRate: '92.6%' }
    }));
  } else if (method === 'POST' && pathname === '/api/v1/verifications/submit') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const newRecord = {
          id: `VER-LOG-${Date.now().toString().slice(-4)}`,
          roadId: payload.roadId,
          roadName: payload.roadName || 'Verified Corridor',
          inspectorName: payload.inspectorName || 'Field Agent',
          timestamp: new Date().toISOString(),
          timeAgo: 'Just now',
          coordinates: payload.coordinates || [27.0512, 88.4681],
          roadStatus: payload.roadStatus,
          severity: payload.severity,
          aiAccuracyRating: 'GROUND_TRUTH_VERIFIED',
          description: payload.description,
          photoUrl: payload.photoUrl,
          meshRelayed: payload.relayedViaMesh || false,
          actionTaken: payload.actionTaken || 'Hazard advisory broadcast.'
        };
        VERIFICATIONS.unshift(newRecord);
        res.writeHead(200);
        res.end(JSON.stringify(newRecord));
      } catch (err) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });
  } else {
    res.writeHead(200);
    res.end(JSON.stringify({
      service: 'MEGH-DRISHTI 2.0 API Server',
      status: 'operational',
      port: PORT,
      region: 'North Eastern Region (NER)'
    }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(` MEGH-DRISHTI 2.0 API Server Active on port ${PORT}`);
  console.log(` Endpoint: http://localhost:${PORT}/api/v1/system/status`);
  console.log(`====================================================`);
});
