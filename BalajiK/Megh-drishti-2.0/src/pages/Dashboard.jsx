import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  BellRing,
  ClipboardList,
  Compass,
  ArrowRight,
  Sparkles,
  RefreshCw,
  ExternalLink,
  Layers,
  ChevronRight
} from 'lucide-react';
import MetricCard from '../components/common/MetricCard';
import RoadMap from '../components/map/RoadMap';
import AiRiskBreakdown from '../components/dashboard/AiRiskBreakdown';
import RiskCharts from '../components/dashboard/RiskCharts';
import StatusBadge from '../components/common/StatusBadge';
import RecommendationPill from '../components/common/RecommendationPill';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    roads,
    alerts,
    pendingVerifications,
    selectedRoadId,
    setSelectedRoadId,
    systemStatus,
    addToast
  } = useApp();

  const [mapRiskFilter, setMapRiskFilter] = useState('ALL');

  // Find currently inspected road or default to highest risk road
  const activeRoad = roads.find((r) => r.id === selectedRoadId) || roads[0];

  // Calculate metrics
  const totalSegments = roads.length;
  const safeCount = roads.filter((r) => r.riskCategory === 'SAFE').length;
  const highRiskCount = roads.filter((r) => r.riskCategory === 'HIGH').length;
  const criticalRiskCount = roads.filter((r) => r.riskCategory === 'CRITICAL').length;
  const activeAlertsCount = alerts.filter((a) => a.status === 'ACTIVE').length;
  const pendingVerificationsCount = pendingVerifications.length;

  const handleSelectRoadFromMap = (road) => {
    setSelectedRoadId(road.id);
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome & Mission Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-gradient-to-r from-[#10192d] via-[#0e1627] to-[#121c32] p-5 sm:p-6 rounded-2xl border border-surface-border shadow-xl">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800 text-[10px] font-mono font-bold uppercase tracking-wider">
              North Eastern Region Task Force
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Sentinel-1 InSAR + AI Ground Truth Grid
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            MEGH-DRISHTI <span className="text-cyan-400">2.0</span> Mission Control
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
            AI-Powered Road Risk Intelligence — Real-time hazard prediction, satellite SAR interferometry, and resilient ESP32 BLE mesh connectivity across 8 North Eastern states.
          </p>
        </div>

        {/* Demo Quick Navigation Flow Shortcut */}
        <div className="flex items-center gap-2 self-start lg:self-auto bg-[#080d19]/80 p-2 rounded-xl border border-slate-800">
          <button
            onClick={() => navigate('/map')}
            className="px-3 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 rounded-lg text-xs font-bold border border-cyan-500/40 flex items-center gap-1.5 transition-colors font-mono"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Open Risk Map</span>
          </button>
          <button
            onClick={() => navigate('/verification')}
            className="px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-xs font-bold border border-purple-500/40 flex items-center gap-1.5 transition-colors font-mono"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Field Console</span>
          </button>
        </div>
      </div>

      {/* 6 KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <MetricCard
          title="Monitored Corridors"
          value={totalSegments}
          subtitle="896 km total coverage"
          icon={Compass}
          colorScheme="blue"
          onClick={() => navigate('/map')}
        />
        <MetricCard
          title="Safe Roads"
          value={safeCount}
          subtitle="Passable all vehicles"
          icon={CheckCircle2}
          colorScheme="emerald"
          onClick={() => setMapRiskFilter('SAFE')}
        />
        <MetricCard
          title="High Risk Roads"
          value={highRiskCount}
          subtitle="Reroute recommended"
          icon={AlertTriangle}
          colorScheme="orange"
          onClick={() => setMapRiskFilter('HIGH')}
        />
        <MetricCard
          title="Critical Risk"
          value={criticalRiskCount}
          subtitle="Active blockage/landslide"
          icon={AlertOctagon}
          colorScheme="red"
          onClick={() => setMapRiskFilter('CRITICAL')}
        />
        <MetricCard
          title="Active Alerts"
          value={activeAlertsCount}
          subtitle="Autonomous warnings"
          icon={BellRing}
          colorScheme="amber"
          onClick={() => navigate('/alerts')}
        />
        <MetricCard
          title="Verifications Due"
          value={pendingVerificationsCount}
          subtitle="Field patrols en route"
          icon={ClipboardList}
          colorScheme="cyan"
          onClick={() => navigate('/verification')}
        />
      </div>

      {/* Main Map Section (Primary visual element) */}
      <div className="bg-[#10192d] border border-surface-border rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Live Road-Risk Operational Geospatial Map
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Interactive Sentinel-1 SAR & Weather overlay for strategic North Eastern mountain highways.
            </p>
          </div>

          {/* Risk Level Filter Chips */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs font-mono">
            <span className="text-slate-400 mr-1 text-[11px]">Filter:</span>
            {['ALL', 'CRITICAL', 'HIGH', 'MODERATE', 'SAFE'].map((risk) => (
              <button
                key={risk}
                onClick={() => setMapRiskFilter(risk)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  mapRiskFilter === risk
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-surface-card hover:bg-surface-cardHover text-slate-300 border border-surface-border'
                }`}
              >
                {risk}
              </button>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <RoadMap
          height="500px"
          filterRisk={mapRiskFilter}
          highlightRoadId={activeRoad.id}
          onSelectRoad={handleSelectRoadFromMap}
        />
      </div>

      {/* 2-Column Section: AI Risk Intelligence & Live Corridor Quick Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: AI Risk Analysis Breakdown Card */}
        <div className="lg:col-span-2">
          <AiRiskBreakdown road={activeRoad} />
        </div>

        {/* Right Col: Active Road Quick Telemetry & Actions */}
        <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider">
                Corridor Telemetry
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Elevation: {activeRoad.elevation}</span>
            </div>

            <h3 className="text-base font-bold text-white mt-2 leading-snug">
              {activeRoad.name}
            </h3>
            <p className="text-xs text-slate-400">{activeRoad.district}, {activeRoad.state}</p>

            {/* Action pill */}
            <div className="mt-3">
              <RecommendationPill action={activeRoad.recommendedAction} size="lg" showDescription />
            </div>

            {/* Sensor readings list */}
            <div className="mt-4 p-3 rounded-lg bg-[#0c1424] border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Pore Water Pressure:</span>
                <span className="text-amber-400 font-bold">{activeRoad.telemetry.porePressure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Soil Saturation:</span>
                <span className="text-blue-400 font-bold">{activeRoad.telemetry.soilSaturation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Micro-tremor Freq:</span>
                <span className="text-emerald-400 font-bold">{activeRoad.telemetry.vibrationFreq}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Transit Status:</span>
                <span className="text-rose-400 font-bold">{activeRoad.telemetry.trafficHaltCount}</span>
              </div>
            </div>

            {/* Alternative Reroute Suggestion */}
            {activeRoad.alternativeRoute && (
              <div className="mt-3 p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40">
                <span className="text-[10px] font-bold text-cyan-400 uppercase font-mono block">
                  Recommended Reroute Corridor
                </span>
                <p className="text-xs font-bold text-white mt-0.5">{activeRoad.alternativeRoute.name}</p>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Delta: {activeRoad.alternativeRoute.extraKm}</span>
                  <span>Est: {activeRoad.alternativeRoute.extraTime}</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
            <button
              onClick={() => navigate('/roads')}
              className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-500/20 font-mono"
            >
              <span>Explore Detailed Dossier & Timeline</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Charts Section: Donut Distribution & Risk Trend Line */}
      <RiskCharts />
    </div>
  );
}
