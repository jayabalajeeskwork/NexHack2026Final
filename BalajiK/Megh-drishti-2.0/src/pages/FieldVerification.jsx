import React, { useState } from 'react';
import {
  ClipboardCheck,
  Camera,
  MapPin,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Send,
  Sparkles,
  Share2,
  ShieldCheck,
  FileText,
  Image as ImageIcon
} from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';
import { useApp } from '../context/AppContext';

export default function FieldVerification() {
  const {
    roads,
    pendingVerifications,
    submittedVerifications,
    handleFieldVerificationSubmit,
    isInternetOnline
  } = useApp();

  // Form State
  const [selectedRoadId, setSelectedRoadId] = useState(roads[0]?.id || 'NER-SK-NH10');
  const [roadStatus, setRoadStatus] = useState('Landslide');
  const [severity, setSeverity] = useState('CRITICAL');
  const [description, setDescription] = useState(
    'Visual confirmation of active mudflow debris over 35 meters. Retaining crib wall breached; road impassable.'
  );
  const [gpsCoords, setGpsCoords] = useState('27.0512, 88.4681');
  const [inspectorName, setInspectorName] = useState('Prem Bhutia (BRO JE-Civil)');
  const [photoUrl, setPhotoUrl] = useState(
    'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preset realistic field sample photos for quick demo selection
  const samplePhotos = [
    {
      label: 'Debris Flow / Landslide',
      url: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80',
      status: 'Landslide',
      sev: 'CRITICAL'
    },
    {
      label: 'Surface Mud Slump',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      status: 'Damaged',
      sev: 'HIGH'
    },
    {
      label: 'Highway Inundation',
      url: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80',
      status: 'Flooded',
      sev: 'MODERATE'
    },
    {
      label: 'Clear Highway Check',
      url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80',
      status: 'Normal',
      sev: 'SAFE'
    }
  ];

  const handleSelectPending = (pending) => {
    setSelectedRoadId(pending.roadId);
    setGpsCoords(`${pending.coordinates[0].toFixed(4)}, ${pending.coordinates[1].toFixed(4)}`);
    setSeverity(pending.riskLevel);
    setDescription(`Ground-truth verification for AI hazard alert: ${pending.aiPrediction}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const chosenRoad = roads.find((r) => r.id === selectedRoadId);

    setTimeout(() => {
      const parsedGps = gpsCoords.split(',').map((c) => parseFloat(c.trim()));
      handleFieldVerificationSubmit({
        roadId: selectedRoadId,
        roadName: chosenRoad ? chosenRoad.name : 'Inspected Corridor',
        inspectorName,
        coordinates: parsedGps.length === 2 && !isNaN(parsedGps[0]) ? parsedGps : [27.0512, 88.4681],
        roadStatus,
        severity,
        description,
        photoUrl,
        relayedViaMesh: !isInternetOnline
      });

      setIsSubmitting(false);
      setDescription('');
    }, 450);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-black text-white tracking-wide">
              Field Ground-Truth Verification Console
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              Mobile & BLE Mesh Sync
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Empowering Border Roads Organisation (BRO), State Disaster Response Forces (SDRF), and PWD patrols to validate AI satellite predictions with real-world inspection telemetry.
          </p>
        </div>

        {/* Connectivity Mode Badge */}
        <div className="flex items-center gap-2 font-mono text-xs self-start sm:self-auto">
          <span className="text-slate-400">Sync Mode:</span>
          {!isInternetOnline ? (
            <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1.5 font-bold">
              <Share2 className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              ESP32 Offline Mesh
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Central Cloud Sync
            </span>
          )}
        </div>
      </div>

      {/* 2-Column: Submission Form & Pending Verifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Verification Submission Form */}
        <div className="lg:col-span-7 bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-cyan-400" />
              <h2 className="text-base font-bold text-white">Log On-Site Verification</h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">FastAPI: POST /api/v1/verifications</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Road Corridor Selection */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-300 block font-mono">
                Target Highway Corridor
              </label>
              <select
                value={selectedRoadId}
                onChange={(e) => setSelectedRoadId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-200 text-xs font-mono focus:outline-none focus:border-cyan-400"
              >
                {roads.map((r) => (
                  <option key={r.id} value={r.id} className="bg-[#0c1424]">
                    {r.name} [{r.state}]
                  </option>
                ))}
              </select>
            </div>

            {/* GPS & Inspector Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-300 flex items-center gap-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GPS Coordinates</span>
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={gpsCoords}
                    onChange={(e) => setGpsCoords(e.target.value)}
                    placeholder="27.0512, 88.4681"
                    className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-200 text-xs font-mono focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={() => setGpsCoords('27.0512, 88.4681')}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-mono border border-slate-700"
                    title="Simulate Mobile GPS Lock"
                  >
                    GPS
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300 block font-mono">
                  Patrol Inspector / Team
                </label>
                <input
                  type="text"
                  value={inspectorName}
                  onChange={(e) => setInspectorName(e.target.value)}
                  placeholder="Officer name and unit"
                  className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-200 text-xs font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Road Status Radio Pills */}
            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-slate-300 block font-mono">
                Observed Physical Road Status
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {['Normal', 'Damaged', 'Blocked', 'Landslide', 'Flooded', 'Unsafe'].map((st) => (
                  <button
                    type="button"
                    key={st}
                    onClick={() => {
                      setRoadStatus(st);
                      if (st === 'Landslide' || st === 'Blocked') setSeverity('CRITICAL');
                      else if (st === 'Damaged' || st === 'Unsafe') setSeverity('HIGH');
                      else if (st === 'Flooded') setSeverity('MODERATE');
                      else setSeverity('SAFE');
                    }}
                    className={`py-2 px-1 rounded-lg text-xs font-bold font-mono text-center transition-all ${
                      roadStatus === st
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                        : 'bg-[#0c1424] text-slate-300 hover:bg-slate-800 border border-slate-700'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Severity selection */}
            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-slate-300 block font-mono">
                Verified Severity Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'CRITICAL', label: 'Critical', color: 'border-red-500 text-red-400 bg-red-500/10' },
                  { key: 'HIGH', label: 'High', color: 'border-orange-500 text-orange-400 bg-orange-500/10' },
                  { key: 'MODERATE', label: 'Moderate', color: 'border-amber-500 text-amber-400 bg-amber-500/10' },
                  { key: 'SAFE', label: 'Safe', color: 'border-emerald-500 text-emerald-400 bg-emerald-500/10' }
                ].map((s) => (
                  <button
                    type="button"
                    key={s.key}
                    onClick={() => setSeverity(s.key)}
                    className={`py-1.5 rounded-lg text-xs font-bold font-mono border transition-all ${
                      severity === s.key ? `${s.color} ring-1 ring-white/20` : 'border-slate-800 bg-[#0c1424] text-slate-400'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Observation Description */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-300 block font-mono">
                Field Observation Details
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail pavement displacement, debris volume, vehicular passage feasibility..."
                className="w-full px-3 py-2 rounded-lg bg-[#0c1424] border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-cyan-400 leading-relaxed font-sans"
              />
            </div>

            {/* Photo Attachment & Realistic Presets */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between font-mono">
                <label className="font-semibold text-slate-300 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Geo-Tagged Site Photo</span>
                </label>
                <span className="text-[10px] text-slate-400">SIH Demo Presets Available</span>
              </div>

              {/* Preset Photo Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {samplePhotos.map((preset, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => {
                      setPhotoUrl(preset.url);
                      setRoadStatus(preset.status);
                      setSeverity(preset.sev);
                    }}
                    className={`p-1.5 rounded-lg border text-left transition-all ${
                      photoUrl === preset.url
                        ? 'border-cyan-400 bg-cyan-950/40'
                        : 'border-slate-800 bg-[#0c1424] hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-14 object-cover rounded mb-1"
                    />
                    <span className="text-[10px] font-bold text-slate-200 block truncate">
                      {preset.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <Send className={`w-3.5 h-3.5 ${isSubmitting ? 'animate-bounce' : ''}`} />
              <span>
                {isSubmitting
                  ? 'Synchronizing Verification...'
                  : !isInternetOnline
                  ? 'Relay Verification via ESP32 BLE Mesh'
                  : 'Submit Verified Ground Truth'}
              </span>
            </button>
          </form>
        </div>

        {/* Right 5 Cols: Pending Verifications Tasks */}
        <div className="lg:col-span-5 bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <h3 className="text-base font-bold text-white">Pending Field Tasks</h3>
              </div>
              <span className="text-xs font-mono font-bold text-amber-400">
                {pendingVerifications.length} Tasks Queued
              </span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[520px] pr-1">
              {pendingVerifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectPending(item)}
                  className="p-3.5 rounded-lg bg-[#0c1424] border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2"
                >
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <span className="font-mono text-[10px] text-cyan-400 font-bold block">
                        {item.id}
                      </span>
                      <h4 className="text-xs font-bold text-white">{item.roadName}</h4>
                    </div>
                    <StatusBadge status={item.riskLevel} size="sm" />
                  </div>

                  <p className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span>{item.location}</span>
                  </p>

                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800/80 text-[11px] text-amber-300/90 font-mono">
                    AI Forecast: {item.aiPrediction}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono">
                    <span>{item.assignedTeam}</span>
                    <span className="text-cyan-400 underline">Tap to Pre-fill Form</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-slate-300">
            <span className="font-bold text-cyan-400 block font-mono">Continuous Feedback Loop:</span>
            Submitting ground-truth verification automatically updates the road's risk factor score and retrains the XGB-InSAR model weights.
          </div>
        </div>
      </div>

      {/* Submitted Field Ground-Truth Audit Log Table */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">
              Verified Ground-Truth Audit History
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {submittedVerifications.length} Field Reports Logged
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {submittedVerifications.map((log) => (
            <div
              key={log.id}
              className="bg-[#0c1424] border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              {/* Photo */}
              {log.photoUrl && (
                <div className="relative h-40 w-full overflow-hidden bg-slate-900">
                  <img
                    src={log.photoUrl}
                    alt={log.roadName}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 left-2">
                    <StatusBadge status={log.severity} size="sm" />
                  </div>
                  {log.meshRelayed && (
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-purple-950/90 text-purple-300 border border-purple-800 text-[10px] font-mono font-bold flex items-center gap-1">
                      <Share2 className="w-3 h-3" />
                      BLE Relayed
                    </div>
                  )}
                </div>
              )}

              {/* Card Details */}
              <div className="p-4 space-y-2 flex-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>{log.id}</span>
                  <span>{log.timeAgo}</span>
                </div>

                <h4 className="text-sm font-bold text-white leading-tight">{log.roadName}</h4>

                <p className="text-xs text-slate-300 leading-relaxed italic line-clamp-3">
                  "{log.description}"
                </p>

                <div className="pt-2 border-t border-slate-800/80 space-y-1 text-[11px] font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status Verified:</span>
                    <strong className="text-white">{log.roadStatus}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Inspector:</span>
                    <span className="text-cyan-300">{log.inspectorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Model Feedback:</span>
                    <span className="text-emerald-400 font-bold">{log.aiAccuracyRating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
