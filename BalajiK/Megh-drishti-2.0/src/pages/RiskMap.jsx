import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Filter,
  Search,
  Compass,
  ArrowRight,
  Layers,
  ChevronRight,
  Radio,
  CloudRain,
  Activity
} from 'lucide-react';
import RoadMap from '../components/map/RoadMap';
import StatusBadge from '../components/common/StatusBadge';
import RecommendationPill from '../components/common/RecommendationPill';
import { useApp } from '../context/AppContext';

export default function RiskMap() {
  const navigate = useNavigate();
  const { roads, selectedRoadId, setSelectedRoadId } = useApp();

  const [stateFilter, setStateFilter] = useState('ALL');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const states = ['ALL', 'Sikkim', 'Nagaland', 'Meghalaya', 'Arunachal Pradesh', 'Assam', 'Manipur', 'Mizoram', 'Tripura'];

  // Filter roads
  const filteredRoads = roads.filter((road) => {
    if (stateFilter !== 'ALL' && road.state.toLowerCase() !== stateFilter.toLowerCase()) return false;
    if (riskFilter !== 'ALL' && road.riskCategory !== riskFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        road.name.toLowerCase().includes(q) ||
        road.highwayNo.toLowerCase().includes(q) ||
        road.district.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedRoad = roads.find((r) => r.id === selectedRoadId) || roads[0];

  return (
    <div className="space-y-4">
      {/* Top Header & Filter Controls */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-5 shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              <h1 className="text-lg sm:text-xl font-black text-white tracking-wide">
                Live Road-Risk Geospatial Map
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                NER Terrain Grid
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-spectral Sentinel-1 SAR interferometry & Doppler radar overlay across North Eastern highways.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>Showing:</span>
            <span className="text-white font-bold">{filteredRoads.length}</span>
            <span>of {roads.length} Corridors</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search highway, corridor, or district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 font-mono"
            />
          </div>

          {/* State Filter */}
          <div className="flex items-center gap-2 bg-[#0c1424] px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400 font-mono whitespace-nowrap">State:</span>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full bg-transparent text-xs text-slate-200 focus:outline-none font-mono cursor-pointer"
            >
              {states.map((s) => (
                <option key={s} value={s} className="bg-[#0c1424] text-slate-200">
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Risk Level Filter */}
          <div className="flex items-center gap-2 bg-[#0c1424] px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400 font-mono whitespace-nowrap">Risk:</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full bg-transparent text-xs text-slate-200 focus:outline-none font-mono cursor-pointer"
            >
              <option value="ALL" className="bg-[#0c1424] text-slate-200">All Risk Classes</option>
              <option value="CRITICAL" className="bg-[#0c1424] text-red-400 font-bold">Critical Risk (80-100)</option>
              <option value="HIGH" className="bg-[#0c1424] text-orange-400 font-bold">High Risk (70-79)</option>
              <option value="MODERATE" className="bg-[#0c1424] text-amber-400 font-bold">Moderate Risk (50-69)</option>
              <option value="SAFE" className="bg-[#0c1424] text-emerald-400 font-bold">Safe / Low (0-49)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Map + Sidebar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left 3 Cols: Interactive Map */}
        <div className="lg:col-span-3">
          <RoadMap
            height="620px"
            filterRisk={riskFilter}
            highlightRoadId={selectedRoad?.id}
            onSelectRoad={(road) => setSelectedRoadId(road.id)}
          />
        </div>

        {/* Right 1 Col: Corridor Directory List */}
        <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 shadow-xl flex flex-col h-[620px]">
          <div className="border-b border-slate-800 pb-2 mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Monitored Corridors
            </h3>
            <span className="text-[10px] text-cyan-400 font-mono">{filteredRoads.length} Listed</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filteredRoads.map((road) => {
              const isSelected = selectedRoad?.id === road.id;
              return (
                <div
                  key={road.id}
                  onClick={() => setSelectedRoadId(road.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-950'
                      : 'bg-surface-card border-surface-border hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="font-bold text-xs text-white leading-tight">{road.shortName}</span>
                    <StatusBadge status={road.riskCategory} size="sm" />
                  </div>

                  <p className="text-[11px] text-slate-400 mt-1">{road.state}</p>

                  <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px] font-mono">
                    <span className="text-slate-400">
                      Score: <strong className="text-white">{road.riskScore}</strong>
                    </span>
                    <RecommendationPill action={road.recommendedAction} size="sm" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Jump to Dossier Button */}
          {selectedRoad && (
            <div className="pt-3 border-t border-slate-800 mt-2">
              <button
                onClick={() => navigate('/roads')}
                className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-500/20 font-mono"
              >
                <span>Inspect {selectedRoad.highwayNo} Dossier</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
