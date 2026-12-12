import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Map,
  Server,
  Shield,
  Save,
  CheckCircle2,
  Share2,
  Sparkles,
  Database
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const { user, systemStatus, addToast } = useApp();

  // Profile Form
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [profileRole, setProfileRole] = useState(user.role);

  // Alert Preferences
  const [prefCritical, setPrefCritical] = useState(true);
  const [prefHigh, setPrefHigh] = useState(true);
  const [prefFieldReports, setPrefFieldReports] = useState(true);
  const [prefMeshAutoBroadcast, setPrefMeshAutoBroadcast] = useState(true);

  // Map Preferences
  const [defaultLayer, setDefaultLayer] = useState('dark');
  const [showRadarDefault, setShowRadarDefault] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Configuration Saved', 'System preferences and station telemetry profiles updated.', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Top Header */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-black text-white tracking-wide">
              System Configurations & Station Preferences
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Configure threshold telemetry, BLE mesh broadcast policies, and GIS satellite visualization layers.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Section 1: Officer Profile */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <User className="w-4 h-4 text-cyan-400" />
          <h2 className="text-base font-bold text-white">Officer & Station Profile</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Full Name</label>
            <input
              type="text"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Official Officer Email</label>
            <input
              type="email"
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Operational Role</label>
            <input
              type="text"
              value={profileRole}
              onChange={(e) => setProfileRole(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Designated Command Center</label>
            <input
              type="text"
              disabled
              value={user.station}
              className="w-full px-3 py-2 rounded-lg bg-[#080d19] border border-slate-800 text-slate-400 text-xs cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Alert Preferences */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Bell className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-bold text-white">Alert Trigger Thresholds & Broadcast Policy</h2>
        </div>

        <div className="space-y-3 text-xs">
          <label className="flex items-center justify-between p-3 rounded-lg bg-[#0c1424] border border-slate-800 cursor-pointer">
            <div>
              <span className="font-bold text-white block">Critical Hazard Notifications</span>
              <span className="text-slate-400">Trigger immediate siren banner when risk score crosses 80/100</span>
            </div>
            <input
              type="checkbox"
              checked={prefCritical}
              onChange={(e) => setPrefCritical(e.target.checked)}
              className="w-4 h-4 rounded text-cyan-500 bg-slate-800 border-slate-700"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-lg bg-[#0c1424] border border-slate-800 cursor-pointer">
            <div>
              <span className="font-bold text-white block">High Risk Road Advisories</span>
              <span className="text-slate-400">Notify district administrations when reroute is recommended (70-79)</span>
            </div>
            <input
              type="checkbox"
              checked={prefHigh}
              onChange={(e) => setPrefHigh(e.target.checked)}
              className="w-4 h-4 rounded text-cyan-500 bg-slate-800 border-slate-700"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-lg bg-[#0c1424] border border-slate-800 cursor-pointer">
            <div>
              <span className="font-bold text-white block">Autonomous ESP32 Mesh Broadcast</span>
              <span className="text-slate-400">Auto-transmit emergency packets to offline hill repeaters on critical failure</span>
            </div>
            <input
              type="checkbox"
              checked={prefMeshAutoBroadcast}
              onChange={(e) => setPrefMeshAutoBroadcast(e.target.checked)}
              className="w-4 h-4 rounded text-purple-500 bg-slate-800 border-slate-700"
            />
          </label>
        </div>
      </div>

      {/* Section 3: System Status & API Health */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Server className="w-4 h-4 text-emerald-400" />
          <h2 className="text-base font-bold text-white">System Architecture & Backend Telemetry</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[#0c1424] border border-slate-800">
            <span className="text-slate-400 text-[10px] block">FastAPI Backend Connector</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-white font-bold">{systemStatus.backend.status}</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">{systemStatus.backend.url}</span>
          </div>

          <div className="p-3 rounded-lg bg-[#0c1424] border border-slate-800">
            <span className="text-slate-400 text-[10px] block">Spatial Database</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Database className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-white font-bold">PostgreSQL 15 + PostGIS 3.3</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">GeoJSON & Polyline indices optimal</span>
          </div>

          <div className="p-3 rounded-lg bg-[#0c1424] border border-slate-800">
            <span className="text-slate-400 text-[10px] block">Satellite InSAR Feed</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-white font-bold">{systemStatus.satelliteData.status}</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">{systemStatus.satelliteData.pass}</span>
          </div>

          <div className="p-3 rounded-lg bg-[#0c1424] border border-slate-800">
            <span className="text-slate-400 text-[10px] block">Prototype Release Version</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-white font-bold">v2.0.4-SIH-NER-EDITION</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">Build hash: 9a4ae8f40</span>
          </div>
        </div>
      </div>
    </div>
  );
}
