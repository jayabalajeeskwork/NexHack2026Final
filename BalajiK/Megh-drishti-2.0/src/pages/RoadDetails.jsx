import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Clock,
  Activity,
  CloudRain,
  Mountain,
  History,
  FileCheck2,
  AlertTriangle,
  Radio,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  Share2,
  Cpu
} from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';
import RecommendationPill from '../components/common/RecommendationPill';
import { useApp } from '../context/AppContext';

export default function RoadDetails() {
  const navigate = useNavigate();
  const { roads, selectedRoadId, setSelectedRoadId, broadcastMeshAlert } = useApp();

  const road = roads.find((r) => r.id === selectedRoadId) || roads[0];

  const factorsList = [
    {
      key: 'rainfall',
      title: 'Rainfall Saturation Index',
      icon: CloudRain,
      color: 'text-blue-400',
      barColor: 'bg-blue-500',
      data: road.factors.rainfall,
      formula: 'IMD Doppler Radar 24hr Cumulative (Weighted 30%)'
    },
    {
      key: 'sarMovement',
      title: 'Sentinel-1 SAR Ground Displacement',
      icon: Activity,
      color: 'text-amber-400',
      barColor: 'bg-amber-500',
      data: road.factors.sarMovement,
      formula: 'Differential InSAR Coherence & Sub-pixel Drift (Weighted 30%)'
    },
    {
      key: 'terrainSlope',
      title: 'DEM Digital Elevation Slope',
      icon: Mountain,
      color: 'text-emerald-400',
      barColor: 'bg-emerald-500',
      data: road.factors.terrainSlope,
      formula: 'SRTM 30m Digital Elevation Model Gradient (Weighted 15%)'
    },
    {
      key: 'historicalFailures',
      title: 'Historical Road Failure Frequency',
      icon: History,
      color: 'text-purple-400',
      barColor: 'bg-purple-500',
      data: road.factors.historicalFailures,
      formula: 'GSI Landslide Susceptibility Atlas 2021-2026 (Weighted 15%)'
    },
    {
      key: 'fieldReports',
      title: 'Field Worker Ground-Truth Feed',
      icon: FileCheck2,
      color: 'text-cyan-400',
      barColor: 'bg-cyan-500',
      data: road.factors.fieldReports,
      formula: 'Real-time GPS Geo-tagged Verification (Weighted 10%)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Corridor Switcher */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              Corridor Dossier #{road.id}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Coordinates: {road.centerCoords[0]}°N, {road.centerCoords[1]}°E
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {road.name}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            District: <strong className="text-white">{road.district}</strong> • State:{' '}
            <strong className="text-cyan-400">{road.state}</strong> • Length:{' '}
            <strong className="text-slate-200">{road.lengthKm} km</strong> • Elevation:{' '}
            <strong className="text-slate-200">{road.elevation}</strong>
          </p>
        </div>

        {/* Quick Corridor Selector Dropdown */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs text-slate-400 font-mono">Switch:</span>
          <select
            value={road.id}
            onChange={(e) => setSelectedRoadId(e.target.value)}
            className="bg-[#0c1424] border border-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg font-mono focus:outline-none focus:border-cyan-400"
          >
            {roads.map((r) => (
              <option key={r.id} value={r.id} className="bg-[#0c1424]">
                [{r.riskCategory}] {r.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hero Operational Recommendation Card */}
      <div className="bg-gradient-to-r from-[#101c36] via-[#10192d] to-[#121c32] border border-cyan-500/30 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Risk Score */}
          <div className="border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-6">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-mono block">
              Current AI Risk Index
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl sm:text-5xl font-black text-white font-mono">
                {road.riskScore}
              </span>
              <span className="text-slate-400 font-mono text-base">/ 100</span>
              <StatusBadge status={road.riskCategory} size="lg" className="ml-2" />
            </div>
            <p className="text-xs text-slate-400 font-mono mt-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Last telemetry recalculation: {road.lastUpdated}</span>
            </p>
          </div>

          {/* Recommended Action (Prominent GO / WAIT / REROUTE / AVOID) */}
          <div className="border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-6 space-y-2">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-mono block">
              Operational Traffic Recommendation
            </span>
            <RecommendationPill action={road.recommendedAction} size="lg" showDescription />
            <p className="text-xs text-slate-300 leading-relaxed italic mt-2">
              "{road.summary}"
            </p>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2.5">
            <button
              onClick={() => navigate('/verification')}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20 font-mono"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Request / Log Field Ground Truth</span>
            </button>

            <button
              onClick={() => broadcastMeshAlert(road.id)}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 border border-purple-500/50 font-bold text-xs flex items-center justify-center gap-2 transition-all font-mono"
            >
              <Share2 className="w-4 h-4" />
              <span>Broadcast Alert to BLE Mesh</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column: AI Risk Contributing Factors vs Real-time Telemetry & Reroute */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Detailed Risk Factors */}
        <div className="lg:col-span-2 bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <h2 className="text-base font-bold text-white">
                Multi-Factor Risk Contribution Model
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              FastAPI: GET /api/v1/roads/{road.id}
            </span>
          </div>

          <div className="space-y-4">
            {factorsList.map((factor) => {
              const Icon = factor.icon;
              const score = factor.data?.score || 50;

              return (
                <div key={factor.key} className="p-3.5 rounded-lg bg-[#0c1424] border border-slate-800 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-slate-800/80">
                        <Icon className={`w-4 h-4 ${factor.color}`} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{factor.title}</h4>
                        <p className="text-[10px] text-slate-400">{factor.formula}</p>
                      </div>
                    </div>

                    <div className="text-right font-mono">
                      <span className="text-xs font-bold text-white">{factor.data?.value}</span>
                      <span className="text-[10px] text-slate-500 block">Weight: {factor.data?.weight}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Hazard Confidence:</span>
                      <span className="text-cyan-300 font-bold">{score} / 100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${factor.barColor} rounded-full transition-all duration-500`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800/80">
                    Status: <strong className="text-white">{factor.data?.status}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Telemetry, Alternative Corridor, and Field Timeline */}
        <div className="space-y-6">
          {/* Subgrade & Geotechnical Sensors */}
          <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono border-b border-slate-800 pb-2">
              Geotechnical Telemetry
            </h3>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-[#0c1424] border border-slate-800 flex justify-between">
                <span className="text-slate-400">Pore Water Pressure</span>
                <span className="text-amber-400 font-bold">{road.telemetry.porePressure}</span>
              </div>
              <div className="p-2.5 rounded bg-[#0c1424] border border-slate-800 flex justify-between">
                <span className="text-slate-400">Micro-seismic Tremor</span>
                <span className="text-emerald-400 font-bold">{road.telemetry.vibrationFreq}</span>
              </div>
              <div className="p-2.5 rounded bg-[#0c1424] border border-slate-800 flex justify-between">
                <span className="text-slate-400">Subgrade Saturation</span>
                <span className="text-blue-400 font-bold">{road.telemetry.soilSaturation}</span>
              </div>
              <div className="p-2.5 rounded bg-[#0c1424] border border-slate-800 flex justify-between">
                <span className="text-slate-400">Traffic Transit Load</span>
                <span className="text-rose-400 font-bold">{road.telemetry.trafficHaltCount}</span>
              </div>
            </div>
          </div>

          {/* Alternative Reroute Corridor */}
          {road.alternativeRoute && (
            <div className="bg-[#10192d] border border-orange-500/30 rounded-xl p-5 shadow-xl space-y-3">
              <div className="flex items-center gap-2 text-orange-400 font-bold text-xs font-mono uppercase">
                <AlertTriangle className="w-4 h-4" />
                <span>Primary Alternative Corridor</span>
              </div>

              <div className="p-3 rounded-lg bg-[#0c1424] border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-white">{road.alternativeRoute.name}</h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Additional Distance</span>
                    <span className="text-cyan-400 font-bold">{road.alternativeRoute.extraKm}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Additional Time</span>
                    <span className="text-cyan-400 font-bold">{road.alternativeRoute.extraTime}</span>
                  </div>
                </div>
                <div className="text-[11px] text-emerald-400 pt-1 border-t border-slate-800">
                  Status: {road.alternativeRoute.condition}
                </div>
              </div>
            </div>
          )}

          {/* Event & Alert Timeline */}
          <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono border-b border-slate-800 pb-2">
              Autonomous Timeline Audit
            </h3>

            <div className="space-y-3 relative pl-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {road.timeline.map((event, idx) => (
                <div key={idx} className="relative text-xs">
                  {/* Dot */}
                  <span
                    className={`absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#10192d] ${
                      event.type === 'hazard' ? 'bg-red-400' :
                      event.type === 'ai' ? 'bg-cyan-400' :
                      event.type === 'alert' ? 'bg-amber-400' :
                      event.type === 'mesh' ? 'bg-purple-400' : 'bg-emerald-400'
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{event.title}</span>
                    <span className="text-[10px] font-mono text-slate-400">{event.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{event.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
