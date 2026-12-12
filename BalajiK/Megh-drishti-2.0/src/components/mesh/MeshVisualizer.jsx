import React, { useState } from 'react';
import {
  Radio,
  Share2,
  WifiOff,
  Wifi,
  BatteryCharging,
  Cpu,
  Send,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Signal
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MeshVisualizer() {
  const {
    meshNodes,
    isInternetOnline,
    setIsInternetOnline,
    meshRelayActive,
    broadcastMeshAlert,
    lastMeshPacket,
    addToast
  } = useApp();

  const [selectedNode, setSelectedNode] = useState(meshNodes[0]);
  const [isSimulatingPacket, setIsSimulatingPacket] = useState(false);
  const [activeHopIndex, setActiveHopIndex] = useState(-1);

  // Hop simulation sequence
  const handleSimulatePacket = () => {
    setIsSimulatingPacket(true);
    setActiveHopIndex(0);

    const hops = [0, 1, 2, 3]; // indices representing path
    hops.forEach((hop, idx) => {
      setTimeout(() => {
        setActiveHopIndex(idx);
        if (idx === hops.length - 1) {
          setTimeout(() => {
            setIsSimulatingPacket(false);
            setActiveHopIndex(-1);
            addToast(
              'BLE Mesh Packet Delivered',
              'Packet reached Authority Command Hub across 3 hops in 142ms without cellular/internet.',
              'success'
            );
          }, 800);
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <div className="space-y-6">
      {/* Live Operational Status Header */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Internet Status */}
        <div className="bg-[#10192d] border border-surface-border p-3.5 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Cellular / Internet</span>
          <div className="mt-1 flex items-center gap-1.5 font-mono font-bold">
            {isInternetOnline ? (
              <>
                <Wifi className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 text-sm">ONLINE</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-rose-400 animate-pulse" />
                <span className="text-rose-400 text-sm">OFFLINE (Blackout)</span>
              </>
            )}
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            {isInternetOnline ? 'Fibre active' : 'Himalayan terrain dead-zone'}
          </span>
        </div>

        {/* BLE Mesh Status */}
        <div className="bg-[#10192d] border border-purple-500/30 p-3.5 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.1)]">
          <span className="text-[10px] text-purple-300 uppercase font-mono block">Bluetooth 5.0 Mesh</span>
          <div className="mt-1 flex items-center gap-1.5 font-mono font-bold">
            <Radio className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-purple-300 text-sm">ACTIVE (Relaying)</span>
          </div>
          <span className="text-[10px] text-purple-400/80 mt-1 block">2.4 GHz ESP32 Long Range</span>
        </div>

        {/* Active Nodes */}
        <div className="bg-[#10192d] border border-surface-border p-3.5 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Connected Nodes</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-xl font-black text-white">{meshNodes.length}</span>
            <span className="text-xs text-slate-400">/ 8 hill relays</span>
          </div>
          <span className="text-[10px] text-emerald-400 mt-1 block">100% Operational quorum</span>
        </div>

        {/* Pending Sync Messages */}
        <div className="bg-[#10192d] border border-surface-border p-3.5 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Pending Sync Packets</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-xl font-black text-amber-400">3</span>
            <span className="text-xs text-slate-400">queued packets</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">Auto-flushes on Internet</span>
        </div>

        {/* Last Sync */}
        <div className="bg-[#10192d] border border-surface-border p-3.5 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Last Gateway Sync</span>
          <div className="mt-1 flex items-center gap-1.5 font-mono">
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '10s' }} />
            <span className="text-white text-sm font-bold">18s ago</span>
          </div>
          <span className="text-[10px] text-cyan-400/80 mt-1 block">Heartbeat Verified</span>
        </div>
      </div>

      {/* Interactive Topology Visualizer Canvas */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-6 shadow-2xl relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-400" />
              <h2 className="text-base font-bold text-white">
                ESP32 + BLE Mesh Network Architecture
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                Self-Healing Ad-Hoc
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Zero cellular dependency. Critical highway alerts hop across battery/solar ESP32 beacons installed along mountain passes.
            </p>
          </div>

          <button
            disabled={isSimulatingPacket}
            onClick={handleSimulatePacket}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all ${
              isSimulatingPacket
                ? 'bg-purple-600/30 text-purple-300 border border-purple-500/50 cursor-wait'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30'
            }`}
          >
            <Send className={`w-3.5 h-3.5 ${isSimulatingPacket ? 'animate-bounce' : ''}`} />
            <span>{isSimulatingPacket ? 'Simulating Relay Hop...' : 'Transmit Test SOS Packet'}</span>
          </button>
        </div>

        {/* Visual Topology Diagram */}
        <div className="relative w-full bg-[#080d19] border border-slate-800 rounded-xl p-4 sm:p-8 min-h-[360px] flex flex-col justify-between overflow-hidden">
          {/* Subtle grid background */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#7c3aed 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />

          {/* Node Flow Representation */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            {/* Stage 1: Field Worker Mobile */}
            <div
              onClick={() => setSelectedNode(meshNodes.find((n) => n.type === 'WORKER_DEVICE'))}
              className={`cursor-pointer p-4 rounded-xl border transition-all ${
                activeHopIndex === 0
                  ? 'bg-sky-500/20 border-sky-400 shadow-[0_0_20px_rgba(2,132,199,0.5)] scale-105'
                  : 'bg-surface-card border-surface-border hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-sky-400 uppercase">Origin</span>
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-sky-900/40 text-sky-300 border border-sky-700/50">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Field Device</h4>
                  <p className="text-[10px] text-slate-400">BRO Unit / Android + BLE</p>
                </div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-slate-400 space-y-0.5 border-t border-slate-800/80 pt-2">
                <div>Battery: <span className="text-emerald-400 font-bold">82%</span></div>
                <div>Payload: <span className="text-sky-300">Hazard SOS Encrypted</span></div>
              </div>
            </div>

            {/* Stage 2: Hill Repeater Node 1 (ESP32) */}
            <div
              onClick={() => setSelectedNode(meshNodes.find((n) => n.id === 'NODE-ESP-01'))}
              className={`cursor-pointer p-4 rounded-xl border transition-all ${
                activeHopIndex === 1
                  ? 'bg-purple-500/20 border-purple-400 shadow-[0_0_20px_rgba(139,92,246,0.5)] scale-105'
                  : 'bg-surface-card border-surface-border hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">Hop 1 • Relay</span>
                <span className="text-[10px] text-slate-400 font-mono">-64 dBm</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-900/40 text-purple-300 border border-purple-700/50">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">ESP32 Repeater</h4>
                  <p className="text-[10px] text-slate-400">Teesta Gorge Pass</p>
                </div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-slate-400 space-y-0.5 border-t border-slate-800/80 pt-2">
                <div>Solar Charge: <span className="text-emerald-400 font-bold">94%</span></div>
                <div>Forwarded: <span className="text-purple-300">1,248 packets</span></div>
              </div>
            </div>

            {/* Stage 3: Hilltop Gateway Node (ESP32) */}
            <div
              onClick={() => setSelectedNode(meshNodes.find((n) => n.id === 'NODE-ESP-02'))}
              className={`cursor-pointer p-4 rounded-xl border transition-all ${
                activeHopIndex === 2
                  ? 'bg-purple-500/20 border-purple-400 shadow-[0_0_20px_rgba(139,92,246,0.5)] scale-105'
                  : 'bg-surface-card border-surface-border hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">Hop 2 • Bridge</span>
                <span className="text-[10px] text-slate-400 font-mono">-52 dBm</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-900/40 text-purple-300 border border-purple-700/50">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">ESP32 Gateway</h4>
                  <p className="text-[10px] text-slate-400">Rangpo Bridge Ridge</p>
                </div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-slate-400 space-y-0.5 border-t border-slate-800/80 pt-2">
                <div>Source: <span className="text-emerald-400 font-bold">Mains / Solar</span></div>
                <div>Forwarded: <span className="text-purple-300">3,410 packets</span></div>
              </div>
            </div>

            {/* Stage 4: Central Command Control Hub */}
            <div
              onClick={() => setSelectedNode(meshNodes.find((n) => n.type === 'CONTROL_NODE'))}
              className={`cursor-pointer p-4 rounded-xl border transition-all ${
                activeHopIndex === 3
                  ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.5)] scale-105'
                  : 'bg-surface-card border-surface-border hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Destination</span>
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-900/40 text-cyan-300 border border-cyan-700/50">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Command Center</h4>
                  <p className="text-[10px] text-slate-400">Guwahati Master Server</p>
                </div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-slate-400 space-y-0.5 border-t border-slate-800/80 pt-2">
                <div>Sync: <span className="text-cyan-400 font-bold">Instant Buffer</span></div>
                <div>Action: <span className="text-emerald-400">Dispatches Response</span></div>
              </div>
            </div>
          </div>

          {/* Animated Connecting Hop Line */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              <span>Mesh Packet TTL: 7 hops</span>
              <span>•</span>
              <span>AES-128 Bit Hardware Encryption</span>
            </div>
            {lastMeshPacket && (
              <span className="text-emerald-400 font-bold">
                Last Packet: {lastMeshPacket.roadName} via {lastMeshPacket.hops} hops ({lastMeshPacket.timestamp})
              </span>
            )}
          </div>
        </div>

        {/* Selected Node Details Dossier */}
        {selectedNode && (
          <div className="mt-4 p-4 rounded-xl bg-[#0c1424] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-cyan-400 font-mono">[{selectedNode.id}]</span>
                <h4 className="text-sm font-bold text-white">{selectedNode.name}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  {selectedNode.type}
                </span>
              </div>
              <p className="text-xs text-slate-400">Deployed at: {selectedNode.location}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-slate-300">
                <BatteryCharging className="w-4 h-4 text-emerald-400" />
                <span>Battery: {selectedNode.battery}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Signal className="w-4 h-4 text-purple-400" />
                <span>RSSI: {selectedNode.rssi}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <RefreshCw className="w-4 h-4 text-cyan-400" />
                <span>Last Ping: {selectedNode.lastPing}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
