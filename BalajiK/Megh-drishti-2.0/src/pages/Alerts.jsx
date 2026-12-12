import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  AlertOctagon,
  Bell,
  CheckCircle2,
  Share2,
  Users,
  Search,
  Filter,
  ArrowRight,
  Clock,
  MapPin,
  X,
  Radio,
  Check
} from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';
import RecommendationPill from '../components/common/RecommendationPill';
import { useApp } from '../context/AppContext';

export default function Alerts() {
  const navigate = useNavigate();
  const { alerts, toggleAlertStatus, broadcastMeshAlert, setSelectedRoadId } = useApp();

  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlert, setSelectedAlert] = useState(null);

  // Filter alerts
  const filteredAlerts = alerts.filter((alert) => {
    if (severityFilter === 'RESOLVED') {
      if (alert.status !== 'RESOLVED') return false;
    } else if (severityFilter !== 'ALL') {
      if (alert.severity !== severityFilter || alert.status === 'RESOLVED') return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        alert.roadName.toLowerCase().includes(q) ||
        alert.location.toLowerCase().includes(q) ||
        alert.cause.toLowerCase().includes(q) ||
        alert.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleBroadcast = (alert) => {
    broadcastMeshAlert(alert.id);
  };

  const handleInspectRoad = (roadId) => {
    setSelectedRoadId(roadId);
    navigate('/roads');
  };

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl font-black text-white tracking-wide">
              Autonomous Alerts & Incident Events
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
              Live Feed
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time hazard notifications triggered by Sentinel-1 SAR interferometry and IMD Doppler radar thresholds.
          </p>
        </div>

        {/* Severity counts */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
            Critical: <strong className="text-white">{alerts.filter((a) => a.severity === 'CRITICAL' && a.status === 'ACTIVE').length}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
            High: <strong className="text-white">{alerts.filter((a) => a.severity === 'HIGH' && a.status === 'ACTIVE').length}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400">
            Resolved: <strong className="text-white">{alerts.filter((a) => a.status === 'RESOLVED').length}</strong>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#10192d] p-3 rounded-xl border border-surface-border">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search alerts by road, location, cause..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 font-mono"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto text-xs font-mono">
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'RESOLVED'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSeverityFilter(filter)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                severityFilter === filter
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-[#0c1424] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Grid */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-[#10192d] border border-surface-border rounded-xl p-12 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
            <h3 className="text-base font-bold text-white">No Matching Alerts</h3>
            <p className="text-xs text-slate-400 mt-1">
              All monitored North Eastern corridors meet clearance thresholds under selected filter.
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-[#10192d] border rounded-xl p-4 sm:p-5 transition-all duration-200 hover:border-slate-600 ${
                alert.severity === 'CRITICAL' && alert.status === 'ACTIVE'
                  ? 'border-red-500/40 bg-gradient-to-r from-red-950/10 via-[#10192d] to-[#10192d]'
                  : alert.severity === 'HIGH' && alert.status === 'ACTIVE'
                  ? 'border-orange-500/30'
                  : 'border-surface-border'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Alert Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-400">{alert.id}</span>
                    <StatusBadge status={alert.severity} size="sm" />
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono">
                      {alert.type}
                    </span>
                    <RecommendationPill action={alert.recommendedAction} size="sm" />
                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1 ml-auto lg:ml-0">
                      <Clock className="w-3 h-3" />
                      {alert.time}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <span>{alert.roadName}</span>
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{alert.location}</span>
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#0c1424] border border-slate-800 text-xs text-slate-300">
                    <strong className="text-slate-400">Trigger Cause: </strong>
                    <span>{alert.cause}</span>
                  </div>
                </div>

                {/* Actions Box */}
                <div className="flex sm:flex-row lg:flex-col gap-2 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800 pt-3 lg:pt-0 lg:pl-4 justify-end">
                  <button
                    onClick={() => handleBroadcast(alert)}
                    className="flex-1 sm:flex-initial px-3 py-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/40 text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-colors"
                    title="Broadcast emergency packet over offline ESP32 mesh"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>BLE Mesh Dispatch</span>
                  </button>

                  <button
                    onClick={() => handleInspectRoad(alert.roadId)}
                    className="flex-1 sm:flex-initial px-3 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/40 text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>View Corridor</span>
                  </button>

                  <button
                    onClick={() => toggleAlertStatus(alert.id)}
                    className={`flex-1 sm:flex-initial px-3 py-2 rounded-lg border text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-colors ${
                      alert.status === 'RESOLVED'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-800 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border-slate-700'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{alert.status === 'RESOLVED' ? 'Reopen Alert' : 'Mark Resolved'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
