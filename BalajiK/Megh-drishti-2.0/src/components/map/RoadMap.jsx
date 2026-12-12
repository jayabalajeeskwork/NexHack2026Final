import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
  Circle,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import {
  Layers,
  CloudRain,
  Radio,
  Users,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Compass,
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import RecommendationPill from '../common/RecommendationPill';
import { useApp } from '../../context/AppContext';

// Helper to center and adjust zoom
function MapViewController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom, { duration: 1.2 });
    }
  }, [center, zoom, map]);
  return null;
}

// Custom DivIcon Generators
const createRiskIcon = (category, score) => {
  const colors = {
    CRITICAL: { bg: '#ef4444', ring: 'rgba(239, 68, 68, 0.4)', text: '#ffffff' },
    HIGH: { bg: '#f97316', ring: 'rgba(249, 115, 22, 0.4)', text: '#ffffff' },
    MODERATE: { bg: '#f59e0b', ring: 'rgba(245, 158, 11, 0.3)', text: '#ffffff' },
    SAFE: { bg: '#10b981', ring: 'rgba(16, 185, 129, 0.3)', text: '#ffffff' }
  };
  const c = colors[category] || colors.SAFE;

  return L.divIcon({
    className: 'custom-risk-marker',
    html: `
      <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 34px; height: 34px;">
        <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background: ${c.ring}; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
        <div style="position: relative; width: 26px; height: 26px; border-radius: 50%; background: ${c.bg}; border: 2px solid #ffffff; box-shadow: 0 4px 10px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 11px; font-weight: bold; color: ${c.text};">
          ${score}
        </div>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });
};

const createMeshIcon = () => {
  return L.divIcon({
    className: 'custom-mesh-marker',
    html: `
      <div style="display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 6px; background: #7c3aed; border: 2px solid #c4b5fd; box-shadow: 0 0 10px rgba(124, 58, 237, 0.6); color: white;">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
};

const createWorkerIcon = () => {
  return L.divIcon({
    className: 'custom-worker-marker',
    html: `
      <div style="display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: #0284c7; border: 2px solid #bae6fd; box-shadow: 0 0 12px rgba(2, 132, 199, 0.6); color: white;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <polyline points="16 11 18 13 22 9"></polyline>
        </svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
};

export default function RoadMap({
  height = '540px',
  interactive = true,
  filterRisk = 'ALL',
  highlightRoadId = null,
  onSelectRoad = null
}) {
  const { roads, meshNodes, pendingVerifications, setSelectedRoadId } = useApp();
  const navigate = useNavigate();

  // NER Geographic Center (spanning Assam, Meghalaya, Sikkim, Nagaland, etc.)
  const nerCenter = [26.2006, 92.9376];
  const [currentCenter, setCurrentCenter] = useState(nerCenter);
  const [currentZoom, setCurrentZoom] = useState(7);

  // Layers Toggles
  const [showWeatherOverlay, setShowWeatherOverlay] = useState(true);
  const [showMeshNodes, setShowMeshNodes] = useState(true);
  const [showFieldWorkers, setShowFieldWorkers] = useState(true);
  const [activeTileType, setActiveTileType] = useState('dark'); // dark, terrain, satellite

  // Selected road preview drawer
  const [inspectedRoad, setInspectedRoad] = useState(null);

  // Filter roads
  const filteredRoads = roads.filter((r) => {
    if (filterRisk !== 'ALL' && r.riskCategory !== filterRisk) return false;
    return true;
  });

  const handleRoadClick = (road) => {
    setInspectedRoad(road);
    setSelectedRoadId(road.id);
    setCurrentCenter(road.centerCoords);
    setCurrentZoom(9);
    if (onSelectRoad) onSelectRoad(road);
  };

  const getRiskColor = (category) => {
    switch (category) {
      case 'CRITICAL': return '#ef4444'; // Red
      case 'HIGH': return '#f97316';     // Orange
      case 'MODERATE': return '#f59e0b'; // Yellow / Amber
      case 'SAFE': return '#10b981';     // Green
      default: return '#10b981';
    }
  };

  // Map tile URLs
  const tileLayers = {
    dark: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Megh-Drishti 2.0 InSAR'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: 'Esri, Maxar, Earthstar Geographics'
    },
    terrain: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenTopoMap'
    }
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-surface-border bg-[#0a0f1d] shadow-2xl" style={{ height }}>
      {/* Top Map Action Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Left: Quick Region Badge & Coordinate */}
        <div className="pointer-events-auto flex items-center gap-2 bg-[#0c1424]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60 shadow-lg text-xs font-mono">
          <Compass className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '16s' }} />
          <span className="text-white font-semibold">NER GRID:</span>
          <span className="text-cyan-300">26.2°N, 92.9°E</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">{filteredRoads.length} Corridors Active</span>
        </div>

        {/* Right: Layer Toggles & Base Switcher */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-[#0c1424]/90 backdrop-blur-md p-1 rounded-lg border border-slate-700/60 shadow-lg text-xs">
          {/* Base Tile Selector */}
          <button
            onClick={() => setActiveTileType(activeTileType === 'dark' ? 'satellite' : 'dark')}
            className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
              activeTileType === 'satellite'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle CartoDB Dark / Satellite Imagery"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{activeTileType === 'satellite' ? 'Satellite' : 'Mission Dark'}</span>
          </button>

          {/* Weather Overlay Toggle */}
          <button
            onClick={() => setShowWeatherOverlay(!showWeatherOverlay)}
            className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
              showWeatherOverlay
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle Precipitation Inflow Band"
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Rain Radar</span>
          </button>

          {/* Mesh Nodes Toggle */}
          <button
            onClick={() => setShowMeshNodes(!showMeshNodes)}
            className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
              showMeshNodes
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle ESP32 Hill Mesh Relays"
          >
            <Radio className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">BLE Mesh</span>
          </button>

          {/* Field Workers Toggle */}
          <button
            onClick={() => setShowFieldWorkers(!showFieldWorkers)}
            className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
              showFieldWorkers
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle Field Worker GPS Positions"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Inspectors</span>
          </button>

          {/* Reset View */}
          <button
            onClick={() => {
              setCurrentCenter(nerCenter);
              setCurrentZoom(7);
              setInspectedRoad(null);
            }}
            className="p-1 rounded text-slate-400 hover:text-white"
            title="Recenter Map on North Eastern Region"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Actual React-Leaflet Map Instance */}
      <MapContainer
        center={nerCenter}
        zoom={7}
        scrollWheelZoom={interactive}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <MapViewController center={currentCenter} zoom={currentZoom} />

        {/* Base Tile Layer */}
        <TileLayer
          url={tileLayers[activeTileType].url}
          attribution={tileLayers[activeTileType].attribution}
          maxZoom={18}
        />

        {/* Weather Precipitation Simulated Radar Inflow Circles */}
        {showWeatherOverlay && (
          <>
            {/* Sikkim Teesta cloudburst cell */}
            <Circle
              center={[27.15, 88.52]}
              radius={38000}
              pathOptions={{
                color: '#3b82f6',
                fillColor: '#2563eb',
                fillOpacity: 0.22,
                weight: 1,
                dashArray: '4, 8'
              }}
            />
            {/* Meghalaya Heavy Monsoon Band */}
            <Circle
              center={[25.35, 92.20]}
              radius={45000}
              pathOptions={{
                color: '#6366f1',
                fillColor: '#4f46e5',
                fillOpacity: 0.18,
                weight: 1,
                dashArray: '4, 8'
              }}
            />
          </>
        )}

        {/* Highway Segments Polylines */}
        {filteredRoads.map((road) => {
          const isSelected = inspectedRoad?.id === road.id || highlightRoadId === road.id;
          const color = getRiskColor(road.riskCategory);

          return (
            <React.Fragment key={road.id}>
              {/* Highlight halo when selected */}
              {isSelected && (
                <Polyline
                  positions={road.path}
                  pathOptions={{
                    color: '#38bdf8',
                    weight: 10,
                    opacity: 0.5,
                    lineCap: 'round',
                    lineJoin: 'round'
                  }}
                />
              )}

              {/* Main Road Corridor Line */}
              <Polyline
                positions={road.path}
                eventHandlers={{
                  click: () => handleRoadClick(road)
                }}
                pathOptions={{
                  color: color,
                  weight: isSelected ? 6 : 4,
                  opacity: 0.9,
                  lineCap: 'round',
                  lineJoin: 'round'
                }}
              />

              {/* Center Marker with Risk Score */}
              <Marker
                position={road.centerCoords}
                icon={createRiskIcon(road.riskCategory, road.riskScore)}
                eventHandlers={{
                  click: () => handleRoadClick(road)
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[220px]">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-1.5">
                      <span className="font-bold text-white text-xs">{road.highwayNo}</span>
                      <StatusBadge status={road.riskCategory} size="sm" />
                    </div>
                    <p className="text-xs text-slate-300 font-medium mt-1">{road.name}</p>
                    <div className="mt-2 text-[11px] text-slate-400 space-y-1 font-mono">
                      <div>State: <span className="text-slate-200">{road.state}</span></div>
                      <div>Risk Score: <span className="text-cyan-400 font-bold">{road.riskScore} / 100</span></div>
                      <div>InSAR Drift: <span className="text-amber-400">{road.factors.sarMovement.value}</span></div>
                      <div>Rainfall: <span className="text-blue-400">{road.factors.rainfall.value}</span></div>
                    </div>
                    <div className="mt-3 flex items-center justify-between pt-1.5 border-t border-slate-700/60">
                      <RecommendationPill action={road.recommendedAction} size="sm" />
                      <button
                        onClick={() => navigate(`/roads`)}
                        className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-0.5"
                      >
                        Dossier <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}

        {/* ESP32 BLE Mesh Relay Nodes */}
        {showMeshNodes &&
          meshNodes.map((node) => (
            <Marker
              key={node.id}
              position={node.coordinates}
              icon={createMeshIcon()}
            >
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <div className="flex items-center justify-between text-xs border-b border-slate-700/60 pb-1">
                    <span className="font-bold text-purple-400">{node.id}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-900/50 text-purple-300 font-mono">
                      ESP32 BLE
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200 mt-1">{node.name}</p>
                  <div className="mt-1.5 text-[10px] text-slate-400 font-mono space-y-0.5">
                    <div>Location: {node.location}</div>
                    <div>Battery: <span className="text-emerald-400">{node.battery}</span></div>
                    <div>Signal: {node.rssi}</div>
                    <div>Relayed: {node.packetsRelayed} packets</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Field Worker GPS Nodes */}
        {showFieldWorkers &&
          pendingVerifications.map((item) => (
            <Marker
              key={item.id}
              position={item.coordinates}
              icon={createWorkerIcon()}
            >
              <Popup>
                <div className="p-1 min-w-[190px]">
                  <div className="flex items-center justify-between text-xs border-b border-slate-700/60 pb-1">
                    <span className="font-bold text-sky-400">Patrol Assigned</span>
                    <span className="text-[10px] px-1 rounded bg-sky-900/60 text-sky-300 font-mono">
                      GPS Fix
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200 mt-1">{item.assignedTeam}</p>
                  <p className="text-[11px] text-amber-300 mt-1">Req: {item.roadName}</p>
                  <button
                    onClick={() => navigate('/verification')}
                    className="mt-2 w-full py-1 text-center bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-300 rounded text-xs font-medium border border-cyan-500/40"
                  >
                    Open Field Console
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      {/* Map Legend Overlay at Bottom Right */}
      <div className="absolute bottom-3 right-3 z-[400] bg-[#0c1424]/90 backdrop-blur-md p-2.5 rounded-lg border border-slate-700/60 shadow-lg text-xs pointer-events-auto">
        <div className="font-bold text-slate-300 mb-1.5 text-[11px] uppercase tracking-wider font-mono">
          Risk Classification
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]"></span>
            <span className="text-slate-300">Critical (80-100)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]"></span>
            <span className="text-slate-300">High (70-79)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f59e0b]"></span>
            <span className="text-slate-300">Moderate (50-69)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]"></span>
            <span className="text-slate-300">Safe (0-49)</span>
          </div>
        </div>
      </div>

      {/* Inspected Road Flyout Drawer (When user clicks on a corridor) */}
      {inspectedRoad && (
        <div className="absolute bottom-3 left-3 z-[400] max-w-sm sm:max-w-md w-full bg-[#0c1424]/95 backdrop-blur-md p-4 rounded-xl border border-cyan-500/40 shadow-2xl pointer-events-auto transition-all animate-slide-up">
          <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                Corridor Telemetry
              </span>
              <h3 className="text-sm font-bold text-white leading-snug">{inspectedRoad.name}</h3>
              <p className="text-xs text-slate-400">{inspectedRoad.district}, {inspectedRoad.state}</p>
            </div>
            <button
              onClick={() => setInspectedRoad(null)}
              className="text-slate-400 hover:text-white p-1"
            >
              ✕
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded bg-surface-card border border-surface-border">
              <span className="text-slate-400 block text-[10px]">AI Risk Score</span>
              <span className="text-base font-extrabold text-white font-mono">{inspectedRoad.riskScore} / 100</span>
              <StatusBadge status={inspectedRoad.riskCategory} size="sm" className="mt-1" />
            </div>
            <div className="p-2 rounded bg-surface-card border border-surface-border flex flex-col justify-between">
              <span className="text-slate-400 block text-[10px]">Recommended Action</span>
              <RecommendationPill action={inspectedRoad.recommendedAction} size="sm" />
            </div>
          </div>

          <p className="mt-2.5 text-xs text-slate-300 line-clamp-2 leading-relaxed">
            {inspectedRoad.summary}
          </p>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-[11px] text-slate-400 font-mono">Updated {inspectedRoad.lastUpdated}</span>
            <button
              onClick={() => navigate('/roads')}
              className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5 transition-colors shadow-md shadow-cyan-500/20"
            >
              <span>View Full Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
