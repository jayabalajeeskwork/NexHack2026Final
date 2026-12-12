// MEGH-DRISHTI 2.0 Mock Dataset — North Eastern Region (NER)
// Realistic data for SIH 2026 prototype demonstration

export const SYSTEM_STATUS = {
  aiEngine: { status: 'ONLINE', latency: '42ms', model: 'Ensemble XGB-InSAR v2.4' },
  satelliteData: { status: 'AVAILABLE', pass: 'Sentinel-1B IW (Ascending)', lastSync: '18 min ago' },
  weatherData: { status: 'LIVE_SIM', source: 'IMD Doppler Radar & ERA5', rainCoverage: '84%' },
  backend: { status: 'CONNECTED', url: 'http://localhost:8000/api/v1 (FastAPI Mock)' },
  offlineMesh: { status: 'ACTIVE', protocol: 'ESP-BLE Mesh v1.2', activeNodes: 8, pendingSync: 3 }
};

export const RECOMMENDED_ACTIONS = {
  GO: {
    label: 'GO',
    color: 'emerald',
    badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    icon: 'CheckCircle2',
    description: 'Road condition is safe for normal vehicular transit. Standard speed limits apply.'
  },
  WAIT: {
    label: 'WAIT',
    color: 'amber',
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    icon: 'Clock',
    description: 'Moderate weather or geological instability detected. Heavy transport advisory in effect; monitor updates.'
  },
  REROUTE: {
    label: 'REROUTE',
    color: 'orange',
    badge: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
    icon: 'Shuffle',
    description: 'High road failure risk identified ahead. Divert to recommended secondary corridors immediately.'
  },
  AVOID: {
    label: 'AVOID',
    color: 'red',
    badge: 'bg-red-500/20 text-red-400 border-red-500/40',
    icon: 'AlertOctagon',
    description: 'Critical danger: Active landslide or road collapse confirmed. Highway closed to all traffic.'
  }
};

export const ROAD_SEGMENTS = [
  {
    id: 'NER-SK-NH10',
    name: 'NH-10 (Sevoke - Teesta - Gangtok Corridor)',
    shortName: 'NH-10 Sevoke - Gangtok',
    highwayNo: 'NH-10',
    state: 'Sikkim',
    district: 'Pakyong & East Sikkim',
    lengthKm: 78.4,
    centerCoords: [27.2038, 88.5284],
    // Coordinates path along Teesta river gorge into Gangtok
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
      { time: '07:20 AM', title: 'AI Risk Engine Calculation', desc: 'Assigned risk index of 84 (High Risk).', type: 'ai' },
      { time: '07:45 AM', title: 'Traffic Reroute Bulletin', desc: 'Advisory sent to Kohima District Administration.', type: 'alert' },
      { time: '08:15 AM', title: 'Field Inspector Dispatched', desc: 'Nagaland PWD field crew inspecting Dzüdza gorge.', type: 'field' }
    ]
  },
  {
    id: 'NER-ML-NH06',
    name: 'NH-06 (Shillong - Jowai - Silchar Gateway)',
    shortName: 'NH-6 Shillong - Silchar',
    highwayNo: 'NH-6',
    state: 'Meghalaya',
    district: 'East Jaintia Hills',
    lengthKm: 124.0,
    centerCoords: [25.3200, 92.3500],
    path: [
      [25.5700, 91.8800],
      [25.4400, 92.1900],
      [25.3300, 92.3800],
      [25.1800, 92.5100],
      [24.8300, 92.7900]
    ],
    riskScore: 79,
    riskCategory: 'HIGH',
    recommendedAction: 'REROUTE',
    lastUpdated: '36 min ago',
    elevation: '1,190m',
    summary: 'Waterlogged subgrade and mud slush near Sonapur tunnel. InSAR detects horizontal displacement of retaining structure.',
    factors: {
      rainfall: { value: '115 mm / 24hr', score: 88, weight: '30%', status: 'Cherrapunji-grade Cloud Burst' },
      sarMovement: { value: '9.6 mm/week', score: 76, weight: '30%', status: 'Retaining Wall Shift' },
      terrainSlope: { value: '41° angle', score: 72, weight: '15%', status: 'Karst Topography' },
      historicalFailures: { value: '11 incidents / 3yr', score: 78, weight: '15%', status: 'Annual Monsoon Cutoff' },
      fieldReports: { value: '1 Pending Report', score: 75, weight: '10%', status: 'Heavy Slush at Tunnel Exit' }
    },
    telemetry: {
      porePressure: '6.2 kPa',
      vibrationFreq: '7.1 Hz',
      soilSaturation: '89%',
      trafficHaltCount: 'Commercial trucks held'
    },
    alternativeRoute: {
      name: 'Via Haflong - Lumding Arterial (Assam route)',
      extraKm: '+62 km',
      extraTime: '+2 hr 30 min',
      condition: 'Stable roadbed, high traffic'
    },
    timeline: [
      { time: '08:00 AM', title: 'Radar Doppler Inflow Flagged', desc: 'Intense rain band entered East Jaintia Hills.', type: 'hazard' },
      { time: '08:35 AM', title: 'SAR Shift Detected at Tunnel Mouth', desc: 'Sentinel-1 sub-pixel correlation shows 9.6mm shift.', type: 'ai' },
      { time: '09:00 AM', title: 'Advisory Broadcast via BLE Mesh', desc: 'Local ESP32 beacon alerted approaching transporters.', type: 'mesh' }
    ]
  },
  {
    id: 'NER-AR-NH13',
    name: 'NH-13 (Trans-Arunachal Highway — Bhalukpong - Tawang)',
    shortName: 'NH-13 Bhalukpong - Tawang',
    highwayNo: 'NH-13',
    state: 'Arunachal Pradesh',
    district: 'West Kameng',
    lengthKm: 182.5,
    centerCoords: [27.3500, 92.4000],
    path: [
      [27.0100, 92.6500],
      [27.1500, 92.5500],
      [27.3200, 92.4200],
      [27.4800, 92.3000],
      [27.5800, 91.8600]
    ],
    riskScore: 61,
    riskCategory: 'MODERATE',
    recommendedAction: 'WAIT',
    lastUpdated: '1 hr ago',
    elevation: '2,890m',
    summary: 'Intermittent rock falls triggered by morning freeze-thaw cycle near Sela Pass approach. Convoy speeds restricted.',
    factors: {
      rainfall: { value: '38 mm / 24hr', score: 55, weight: '30%', status: 'Light Rain & Sleet' },
      sarMovement: { value: '5.1 mm/week', score: 62, weight: '30%', status: 'Minor Joint Slippage' },
      terrainSlope: { value: '62° angle', score: 94, weight: '15%', status: 'Extreme Alpine Cliffs' },
      historicalFailures: { value: '6 incidents / 3yr', score: 52, weight: '15%', status: 'Snow & Rockfall Seasonal' },
      fieldReports: { value: '1 Verified Clean', score: 40, weight: '10%', status: 'BRO Bulldozer on Standby' }
    },
    telemetry: {
      porePressure: '3.1 kPa',
      vibrationFreq: '4.5 Hz',
      soilSaturation: '58%',
      trafficHaltCount: '15 min convoy interval'
    },
    alternativeRoute: {
      name: 'Sela Tunnel Bypass (Operational Lane)',
      extraKm: '+0 km',
      extraTime: 'Standard',
      condition: 'Restricted military & permit holders only'
    },
    timeline: [
      { time: '07:15 AM', title: 'Sub-zero Thermal Inversion', desc: 'Temperature fluctuation recorded at Sela summit.', type: 'hazard' },
      { time: '08:45 AM', title: 'Moderate Risk Advisory', desc: 'BRO units stationed with clearance bulldozers.', type: 'alert' }
    ]
  },
  {
    id: 'NER-AS-NH37',
    name: 'NH-715 / Old NH-37 (Kaziranga Southern Corridor)',
    shortName: 'NH-715 Kaziranga Stretch',
    highwayNo: 'NH-715',
    state: 'Assam',
    district: 'Golaghat & Nagaon',
    lengthKm: 94.0,
    centerCoords: [26.5800, 93.3500],
    path: [
      [26.5500, 92.9500],
      [26.5900, 93.1800],
      [26.6200, 93.4200],
      [26.6500, 93.7000]
    ],
    riskScore: 58,
    riskCategory: 'MODERATE',
    recommendedAction: 'WAIT',
    lastUpdated: '45 min ago',
    elevation: '72m',
    summary: 'Brahmaputra overflow causing water stagnation in 3 animal corridors. 40km/h speed limit strictly enforced.',
    factors: {
      rainfall: { value: '64 mm / 24hr', score: 68, weight: '30%', status: 'Upstream Basin Flooding' },
      sarMovement: { value: '2.0 mm/week', score: 30, weight: '30%', status: 'Stable Ground Embankment' },
      terrainSlope: { value: '4° angle', score: 10, weight: '15%', status: 'Alluvial Floodplain' },
      historicalFailures: { value: '18 incidents / 3yr', score: 85, weight: '15%', status: 'Annual Flood Inundation' },
      fieldReports: { value: 'Forest Dept Monitored', score: 50, weight: '10%', status: 'Speed Cameras Active' }
    },
    telemetry: {
      porePressure: '4.2 kPa',
      vibrationFreq: '1.2 Hz',
      soilSaturation: '92%',
      trafficHaltCount: 'Speed restricted'
    },
    alternativeRoute: {
      name: 'Via North Bank Arterial (NH-15 through Tezpur)',
      extraKm: '+48 km',
      extraTime: '+1 hr 20 min',
      condition: 'Smooth transit across Kaliabhomora bridge'
    },
    timeline: [
      { time: '09:00 AM', title: 'River Gauge Crossing Warning Level', desc: 'Central Water Commission alert at Dhansiri confluence.', type: 'hazard' },
      { time: '09:30 AM', title: 'Automated Pilot Vehicle Escort', desc: 'Vehicular movement paced to safeguard crossing wildlife.', type: 'alert' }
    ]
  },
  {
    id: 'NER-MN-NH102',
    name: 'NH-102 (Imphal - Pallel - Moreh Border Highway)',
    shortName: 'NH-102 Imphal - Moreh',
    highwayNo: 'NH-102',
    state: 'Manipur',
    district: 'Tengnoupal & Chandel',
    lengthKm: 108.0,
    centerCoords: [24.4500, 94.1500],
    path: [
      [24.8000, 93.9400],
      [24.6200, 94.0200],
      [24.4600, 94.1400],
      [24.2500, 94.3000]
    ],
    riskScore: 74,
    riskCategory: 'HIGH',
    recommendedAction: 'REROUTE',
    lastUpdated: '1 hr 10 min ago',
    elevation: '940m',
    summary: 'Differential subsidence observed along Tengnoupal hill spine. Tension cracks developing across both lanes.',
    factors: {
      rainfall: { value: '72 mm / 24hr', score: 70, weight: '30%', status: 'Sustained Monsoon Showers' },
      sarMovement: { value: '8.9 mm/week', score: 81, weight: '30%', status: 'Active Slope Creep' },
      terrainSlope: { value: '38° angle', score: 68, weight: '15%', status: 'Sedimentary Slopes' },
      historicalFailures: { value: '8 incidents / 3yr', score: 74, weight: '15%', status: 'Subsidence Recurrence' },
      fieldReports: { value: '1 Report Under Review', score: 76, weight: '10%', status: 'Surface Fissures' }
    },
    telemetry: {
      porePressure: '5.4 kPa',
      vibrationFreq: '6.2 Hz',
      soilSaturation: '78%',
      trafficHaltCount: 'Single heavy convoy'
    },
    alternativeRoute: {
      name: 'Old Cachar Road Diversion (4WD Only)',
      extraKm: '+38 km',
      extraTime: '+2 hr',
      condition: 'Rugged terrain, unpaved sections'
    },
    timeline: [
      { time: '06:45 AM', title: 'Tension Crack Detected', desc: 'Sentinel-1 interferogram verified 8.9mm creep.', type: 'ai' },
      { time: '08:00 AM', title: 'Notice to Transporters', desc: 'Vehicles exceeding 16 tonnes prohibited.', type: 'alert' }
    ]
  },
  {
    id: 'NER-MZ-NH306',
    name: 'NH-306 (Silchar - Vairengte - Aizawl Lifeline)',
    shortName: 'NH-306 Silchar - Aizawl',
    highwayNo: 'NH-306',
    state: 'Mizoram',
    district: 'Kolasib & Aizawl',
    lengthKm: 130.0,
    centerCoords: [24.1000, 92.7500],
    path: [
      [24.5500, 92.7800],
      [24.3000, 92.7600],
      [24.0500, 92.7100],
      [23.7300, 92.7100]
    ],
    riskScore: 68,
    riskCategory: 'MODERATE',
    recommendedAction: 'WAIT',
    lastUpdated: '1 hr 30 min ago',
    elevation: '1,120m',
    summary: 'Slope stabilization netting compromised at km 44. Minor debris roll-downs cleared by local disaster teams.',
    factors: {
      rainfall: { value: '52 mm / 24hr', score: 60, weight: '30%', status: 'Intermittent Showers' },
      sarMovement: { value: '6.4 mm/week', score: 68, weight: '30%', status: 'Gradual Creep' },
      terrainSlope: { value: '44° angle', score: 78, weight: '15%', status: 'Steep Phyllite Hillside' },
      historicalFailures: { value: '7 incidents / 3yr', score: 65, weight: '15%', status: 'Prone to Silt Slides' },
      fieldReports: { value: '1 Verified Cleared', score: 45, weight: '10%', status: 'Debris Cleared from Shoulder' }
    },
    telemetry: {
      porePressure: '4.8 kPa',
      vibrationFreq: '4.9 Hz',
      soilSaturation: '72%',
      trafficHaltCount: 'Flowing with caution'
    },
    alternativeRoute: {
      name: 'Via Bairabi - Mamit Link Road',
      extraKm: '+52 km',
      extraTime: '+2 hr 15 min',
      condition: 'Winding ghat road'
    },
    timeline: [
      { time: '09:20 AM', title: 'Local Earth Movement Flagged', desc: 'InSAR alert dispatched to Kolasib administration.', type: 'ai' },
      { time: '10:00 AM', title: 'Clearing Crew Completed Removal', desc: 'Ghat open under escorted convoy.', type: 'field' }
    ]
  },
  {
    id: 'NER-TR-NH08',
    name: 'NH-08 (Agartala - Udaipur - Sabroom Southern Corridor)',
    shortName: 'NH-8 Agartala - Sabroom',
    highwayNo: 'NH-08',
    state: 'Tripura',
    district: 'West Tripura & South Tripura',
    lengthKm: 135.0,
    centerCoords: [23.4000, 91.4500],
    path: [
      [23.8300, 91.2800],
      [23.5300, 91.4800],
      [23.3200, 91.5600],
      [23.0000, 91.7000]
    ],
    riskScore: 18,
    riskCategory: 'SAFE',
    recommendedAction: 'GO',
    lastUpdated: '15 min ago',
    elevation: '32m',
    summary: 'Corridor in optimal condition. Reinforced drainage canals and slope vegetation preventing erosion. All lanes open.',
    factors: {
      rainfall: { value: '12 mm / 24hr', score: 15, weight: '30%', status: 'Dry / Trace Rain' },
      sarMovement: { value: '0.4 mm/week', score: 10, weight: '30%', status: 'Nominal Ground Stability' },
      terrainSlope: { value: '8° angle', score: 15, weight: '15%', status: 'Gentle Lowland Undulations' },
      historicalFailures: { value: '1 incident / 3yr', score: 12, weight: '15%', status: 'Highly Resilient' },
      fieldReports: { value: 'All Verified Clear', score: 10, weight: '10%', status: 'Regular Patrol Normal' }
    },
    telemetry: {
      porePressure: '1.2 kPa',
      vibrationFreq: '0.8 Hz',
      soilSaturation: '34%',
      trafficHaltCount: 'Zero delays'
    },
    alternativeRoute: {
      name: 'Primary corridor in optimal condition',
      extraKm: '0 km',
      extraTime: 'None',
      condition: 'Fast transit'
    },
    timeline: [
      { time: '06:00 AM', title: 'Daily Health Diagnostic', desc: 'Full automated telemetry sweep: Status Normal.', type: 'ai' },
      { time: '08:30 AM', title: 'Routine Patrol Check-in', desc: 'Tripura PWD verified clear right of way.', type: 'field' }
    ]
  }
];

export const ALERTS_DATA = [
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
  },
  {
    id: 'ALT-2026-088',
    roadId: 'NER-NL-NH29',
    roadName: 'NH-29 (Dimapur - Kohima)',
    location: 'Dzüdza River Bridge sector, Kohima, Nagaland',
    coordinates: [25.7500, 93.9000],
    severity: 'HIGH',
    type: 'Ground Movement',
    riskScore: 84,
    cause: 'Active shale slippage and mudslide encroaching right carriage-way',
    status: 'ACTIVE',
    recommendedAction: 'REROUTE',
    time: '24 min ago',
    timestamp: '2026-09-04T16:16:00Z',
    dispatchStatus: 'PENDING_VERIFICATION',
    meshBroadcast: 'BROADCAST_ACTIVE'
  },
  {
    id: 'ALT-2026-087',
    roadId: 'NER-ML-NH06',
    roadName: 'NH-06 (Shillong - Silchar)',
    location: 'Sonapur Tunnel Southern Portal, East Jaintia Hills, Meghalaya',
    coordinates: [25.1800, 92.5100],
    severity: 'HIGH',
    type: 'Road Surface Failure',
    riskScore: 79,
    cause: 'Subgrade washout and rockfall over retaining structures',
    status: 'ACTIVE',
    recommendedAction: 'REROUTE',
    time: '36 min ago',
    timestamp: '2026-09-04T16:04:00Z',
    dispatchStatus: 'PENDING_VERIFICATION',
    meshBroadcast: 'QUEUED'
  },
  {
    id: 'ALT-2026-086',
    roadId: 'NER-MN-NH102',
    roadName: 'NH-102 (Imphal - Moreh)',
    location: 'Tengnoupal Hill Crest km 62, Manipur',
    coordinates: [24.4600, 94.1400],
    severity: 'HIGH',
    type: 'Road Blockage',
    riskScore: 74,
    cause: 'Tension crack widening to 4.2 inches across embankment',
    status: 'ACTIVE',
    recommendedAction: 'REROUTE',
    time: '1 hr 10 min ago',
    timestamp: '2026-09-04T15:30:00Z',
    dispatchStatus: 'PENDING_VERIFICATION',
    meshBroadcast: 'BROADCAST_ACTIVE'
  },
  {
    id: 'ALT-2026-085',
    roadId: 'NER-AR-NH13',
    roadName: 'NH-13 (Bhalukpong - Tawang)',
    location: 'Near Sela Pass approach km 142, West Kameng, Arunachal Pradesh',
    coordinates: [27.4800, 92.3000],
    severity: 'MEDIUM',
    type: 'Heavy Rainfall',
    riskScore: 61,
    cause: 'Freeze-thaw rock detachment risk; subgrade temperature dropping',
    status: 'ACTIVE',
    recommendedAction: 'WAIT',
    time: '1 hr 45 min ago',
    timestamp: '2026-09-04T14:55:00Z',
    dispatchStatus: 'RESOLVED',
    meshBroadcast: 'DELIVERED'
  },
  {
    id: 'ALT-2026-084',
    roadId: 'NER-AS-NH37',
    roadName: 'NH-715 (Kaziranga Stretch)',
    location: 'Kohora Range wildlife corridor km 118, Assam',
    coordinates: [26.5900, 93.1800],
    severity: 'MEDIUM',
    type: 'Road Surface Failure',
    riskScore: 58,
    cause: 'Backwater inundation over road shoulders from Brahmaputra swell',
    status: 'RESOLVED',
    recommendedAction: 'WAIT',
    time: '3 hr ago',
    timestamp: '2026-09-04T13:40:00Z',
    dispatchStatus: 'RESOLVED',
    meshBroadcast: 'DELIVERED'
  }
];

export const PENDING_VERIFICATIONS = [
  {
    id: 'VER-REQ-101',
    roadId: 'NER-SK-NH10',
    roadName: 'NH-10 (Sevoke - Gangtok)',
    location: '29th Mile / Seti Jhora, Sikkim',
    coordinates: [27.0500, 88.4667],
    riskLevel: 'CRITICAL',
    aiPrediction: 'Massive Debris Flow & Subgrade Collapse (Score: 92)',
    timeDetected: '05:42 AM Today',
    status: 'PENDING',
    priority: 'URGENT',
    assignedTeam: 'BRO Project Swastik (Unit 44)'
  },
  {
    id: 'NER-NL-NH29',
    id: 'VER-REQ-102',
    roadId: 'NER-NL-NH29',
    roadName: 'NH-29 (Dimapur - Kohima)',
    location: 'Dzüdza River Bridge approach, Nagaland',
    coordinates: [25.7500, 93.9000],
    riskLevel: 'HIGH',
    aiPrediction: 'Shale Hillside Slump onto Westbound Carriage-way (Score: 84)',
    timeDetected: '07:20 AM Today',
    status: 'PENDING',
    priority: 'HIGH',
    assignedTeam: 'Nagaland PWD Quick Response Team'
  },
  {
    id: 'VER-REQ-103',
    roadId: 'NER-ML-NH06',
    roadName: 'NH-06 (Shillong - Silchar)',
    location: 'Sonapur Tunnel exit, East Jaintia Hills, Meghalaya',
    coordinates: [25.1800, 92.5100],
    riskLevel: 'HIGH',
    aiPrediction: 'Retaining Wall Shear & Slush Accumulation (Score: 79)',
    timeDetected: '08:35 AM Today',
    status: 'PENDING',
    priority: 'HIGH',
    assignedTeam: 'Meghalaya SDRF Team Alpha'
  },
  {
    id: 'VER-REQ-104',
    roadId: 'NER-MN-NH102',
    roadName: 'NH-102 (Imphal - Moreh)',
    location: 'Tengnoupal Hill spine km 62, Manipur',
    coordinates: [24.4600, 94.1400],
    riskLevel: 'HIGH',
    aiPrediction: 'Longitudinal Tension Cracks & Subsidence (Score: 74)',
    timeDetected: '06:45 AM Today',
    status: 'PENDING',
    priority: 'MEDIUM',
    assignedTeam: 'BRO Project Sevak'
  }
];

export const SUBMITTED_VERIFICATIONS = [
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
    description: 'Confirmed complete breach of retaining crib wall. Approximately 40 meters of downhill asphalt washed away into Teesta gorge. Heavy boulder roll continues.',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80',
    meshRelayed: true,
    actionTaken: 'Road fully barriered at Rangpo checkpost. Rerouted to NH-717A.'
  },
  {
    id: 'VER-LOG-093',
    roadId: 'NER-AR-NH13',
    roadName: 'NH-13 (Bhalukpong - Tawang)',
    inspectorName: 'Tenzing Norbu (BRO Project Vartak)',
    timestamp: '2026-09-04T08:15:00Z',
    timeAgo: '2 hr ago',
    coordinates: [27.4810, 92.3020],
    roadStatus: 'Damaged',
    severity: 'MODERATE',
    aiAccuracyRating: 'MATCHED_PREDICTION',
    description: 'Minor stone detachments successfully swept by snow-clearing grader. Surface icy but passable with tire chains.',
    photoUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    meshRelayed: true,
    actionTaken: 'Advisory posted; single convoy lane open.'
  },
  {
    id: 'VER-LOG-092',
    roadId: 'NER-AS-NH37',
    roadName: 'NH-715 (Kaziranga Corridor)',
    inspectorName: 'Anil Baruah (Assam Forest Patrol)',
    timestamp: '2026-09-04T09:40:00Z',
    timeAgo: '3.5 hr ago',
    coordinates: [26.5910, 93.1820],
    roadStatus: 'Flooded',
    severity: 'MODERATE',
    aiAccuracyRating: 'MATCHED_PREDICTION',
    description: 'Water receding from tarmac into drainage swale. 15cm puddle remaining on shoulder. Barricades removed.',
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80',
    meshRelayed: false,
    actionTaken: 'Speed restrictions maintained at 40 km/h.'
  }
];

export const MESH_NODES = [
  {
    id: 'NODE-ESP-01',
    name: 'Teesta Gorge Relay Alpha',
    type: 'RELAY_NODE',
    location: 'NH-10 km 28 (Sikkim)',
    coordinates: [27.0500, 88.4667],
    status: 'ONLINE',
    battery: '94%',
    rssi: '-64 dBm',
    hopsToGateway: 1,
    lastPing: '4s ago',
    packetsRelayed: 1248,
    connectedPeers: ['NODE-ESP-02', 'NODE-FLD-101']
  },
  {
    id: 'NODE-ESP-02',
    name: 'Rangpo Gateway Node',
    type: 'GATEWAY_NODE',
    location: 'Rangpo Checkpost Bridge',
    coordinates: [27.1750, 88.5280],
    status: 'ONLINE',
    battery: '100% (Mains Solar)',
    rssi: '-52 dBm',
    hopsToGateway: 0,
    lastPing: '2s ago',
    packetsRelayed: 3410,
    connectedPeers: ['NODE-ESP-01', 'NODE-AUTH-01']
  },
  {
    id: 'NODE-FLD-101',
    name: 'Field Worker Device (BRO Unit 44)',
    type: 'WORKER_DEVICE',
    location: '29th Mile Washout Sector',
    coordinates: [27.0520, 88.4680],
    status: 'TRANSMITTING',
    battery: '82%',
    rssi: '-71 dBm',
    hopsToGateway: 2,
    lastPing: '8s ago',
    packetsRelayed: 87,
    connectedPeers: ['NODE-ESP-01']
  },
  {
    id: 'NODE-ESP-03',
    name: 'Dzüdza River Repeater',
    type: 'RELAY_NODE',
    location: 'NH-29 Dzüdza Gorge (Nagaland)',
    coordinates: [25.7500, 93.9000],
    status: 'ONLINE',
    battery: '88%',
    rssi: '-68 dBm',
    hopsToGateway: 1,
    lastPing: '5s ago',
    packetsRelayed: 890,
    connectedPeers: ['NODE-ESP-04', 'NODE-FLD-102']
  },
  {
    id: 'NODE-ESP-04',
    name: 'Kohima Hilltop Master Beacon',
    type: 'GATEWAY_NODE',
    location: 'Kohima Secretariat Hill',
    coordinates: [25.6700, 94.1000],
    status: 'ONLINE',
    battery: '99% (Mains)',
    rssi: '-48 dBm',
    hopsToGateway: 0,
    lastPing: '1s ago',
    packetsRelayed: 4120,
    connectedPeers: ['NODE-ESP-03', 'NODE-AUTH-01']
  },
  {
    id: 'NODE-FLD-102',
    name: 'Field Patrol Device (Nagaland PWD)',
    type: 'WORKER_DEVICE',
    location: 'Phesama Bypass Entry',
    coordinates: [25.7200, 93.9200],
    status: 'ONLINE',
    battery: '76%',
    rssi: '-78 dBm',
    hopsToGateway: 2,
    lastPing: '12s ago',
    packetsRelayed: 64,
    connectedPeers: ['NODE-ESP-03']
  },
  {
    id: 'NODE-ESP-05',
    name: 'Sonapur Tunnel Repeater',
    type: 'RELAY_NODE',
    location: 'NH-06 Portal West (Meghalaya)',
    coordinates: [25.1800, 92.5100],
    status: 'ONLINE',
    battery: '91%',
    rssi: '-65 dBm',
    hopsToGateway: 1,
    lastPing: '3s ago',
    packetsRelayed: 1540,
    connectedPeers: ['NODE-AUTH-01']
  },
  {
    id: 'NODE-AUTH-01',
    name: 'NER Mission Control Authority Hub',
    type: 'CONTROL_NODE',
    location: 'Guwahati Command Centre',
    coordinates: [26.1445, 91.7362],
    status: 'ONLINE',
    battery: '100% (Grid + Dual UPS)',
    rssi: '-38 dBm',
    hopsToGateway: 0,
    lastPing: 'Direct',
    packetsRelayed: 12890,
    connectedPeers: ['NODE-ESP-02', 'NODE-ESP-04', 'NODE-ESP-05']
  }
];

export const NER_STATE_RISK_SUMMARY = [
  { state: 'Sikkim', monitoredKm: 420, criticalKm: 78, highKm: 110, safeKm: 232, avgRiskScore: 68 },
  { state: 'Nagaland', monitoredKm: 580, criticalKm: 42, highKm: 180, safeKm: 358, avgRiskScore: 61 },
  { state: 'Meghalaya', monitoredKm: 640, criticalKm: 35, highKm: 165, safeKm: 440, avgRiskScore: 59 },
  { state: 'Manipur', monitoredKm: 490, criticalKm: 28, highKm: 140, safeKm: 322, avgRiskScore: 54 },
  { state: 'Arunachal', monitoredKm: 980, criticalKm: 30, highKm: 210, safeKm: 740, avgRiskScore: 51 },
  { state: 'Mizoram', monitoredKm: 410, criticalKm: 12, highKm: 95, safeKm: 303, avgRiskScore: 47 },
  { state: 'Assam', monitoredKm: 1650, criticalKm: 15, highKm: 120, safeKm: 1515, avgRiskScore: 38 },
  { state: 'Tripura', monitoredKm: 380, criticalKm: 0, highKm: 25, safeKm: 355, avgRiskScore: 24 }
];

export const RISK_TREND_DATA = [
  { day: 'Day -6', critical: 1, high: 2, moderate: 4, safe: 18 },
  { day: 'Day -5', critical: 1, high: 3, moderate: 4, safe: 17 },
  { day: 'Day -4', critical: 2, high: 4, moderate: 3, safe: 16 },
  { day: 'Day -3', critical: 3, high: 4, moderate: 5, safe: 13 },
  { day: 'Day -2', critical: 2, high: 5, moderate: 4, safe: 14 },
  { day: 'Yesterday', critical: 3, high: 6, moderate: 4, safe: 12 },
  { day: 'Today', critical: 4, high: 6, moderate: 3, safe: 12 }
];

export const RAIN_RISK_CORRELATION = [
  { road: 'NH-10 Sevoke', rainMm: 142, sarShiftMm: 18.4, riskScore: 92, status: 'Critical' },
  { road: 'NH-29 Dimapur', rainMm: 88, sarShiftMm: 11.2, riskScore: 84, status: 'High' },
  { road: 'NH-6 Shillong', rainMm: 115, sarShiftMm: 9.6, riskScore: 79, status: 'High' },
  { road: 'NH-102 Imphal', rainMm: 72, sarShiftMm: 8.9, riskScore: 74, status: 'High' },
  { road: 'NH-306 Aizawl', rainMm: 52, sarShiftMm: 6.4, riskScore: 68, status: 'Moderate' },
  { road: 'NH-13 Tawang', rainMm: 38, sarShiftMm: 5.1, riskScore: 61, status: 'Moderate' },
  { road: 'NH-715 Kaziranga', rainMm: 64, sarShiftMm: 2.0, riskScore: 58, status: 'Moderate' },
  { road: 'NH-8 Sabroom', rainMm: 12, sarShiftMm: 0.4, riskScore: 18, status: 'Safe' },
  { road: 'NH-27 Guwahati', rainMm: 24, sarShiftMm: 0.8, riskScore: 22, status: 'Safe' },
  { road: 'NH-208 Kailashahar', rainMm: 31, sarShiftMm: 1.2, riskScore: 28, status: 'Safe' }
];

export const USER_PROFILE = {
  name: 'Er. Rajesh Sharma',
  role: 'Chief Highway Risk Operations Officer',
  department: 'North Eastern Council & Border Roads Task Force',
  station: 'Guwahati Regional Command Center',
  email: 'rajesh.sharma@meghdrishti.gov.in',
  accessLevel: 'MISSION_DIRECTOR'
};
