import React from 'react';
import {
  Share2,
  Radio,
  WifiOff,
  Cpu,
  Shield,
  Layers,
  Sparkles,
  Info,
  Server,
  Zap,
  CheckCircle2
} from 'lucide-react';
import MeshVisualizer from '../components/mesh/MeshVisualizer';
import { useApp } from '../context/AppContext';

export default function OfflineMesh() {
  const { isInternetOnline, setIsInternetOnline } = useApp();

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#170e2b] via-[#111933] to-[#0c1424] border border-purple-500/30 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-mono font-bold uppercase tracking-wider">
              SIH 2026 Core Innovation
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Hardware ESP32 + Bluetooth 5.0 Long-Range Mesh
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Offline Resilient Mesh Network Architecture
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            In the rugged mountain valleys of Sikkim, Nagaland, and Arunachal Pradesh, monsoon cloudbursts and landslides routinely sever optical fiber cables and cellular towers. MEGH-DRISHTI 2.0 deploys low-cost solar-powered ESP32 mesh nodes along highway mileposts, creating an autonomous, self-healing communication web capable of relaying emergency road closures and field verifications without cellular coverage.
          </p>
        </div>
      </div>

      {/* Main Interactive Mesh Visualizer & Packet Simulator */}
      <MeshVisualizer />

      {/* Technical Specifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#10192d] border border-surface-border p-5 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono uppercase">
            <Cpu className="w-4 h-4" />
            <span>Hardware Stack</span>
          </div>
          <h3 className="text-sm font-bold text-white">ESP32-WROOM-32D Microcontrollers</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Equipped with 2.4 GHz dual-mode Wi-Fi and Bluetooth LE. Consumes less than 15mA in beacon mode, powered by 10W monocrystalline solar panels and 18650 LiFePO4 cells.
          </p>
        </div>

        <div className="bg-[#10192d] border border-surface-border p-5 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-xs font-mono uppercase">
            <Share2 className="w-4 h-4" />
            <span>Protocol & Routing</span>
          </div>
          <h3 className="text-sm font-bold text-white">Flooding with Managed TTL & Deduplication</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ad-hoc mesh topology with 7-hop packet life. Message cache prevents broadcast storms. Cryptographic SHA-256 signatures ensure non-repudiation of hazard notifications.
          </p>
        </div>

        <div className="bg-[#10192d] border border-surface-border p-5 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs font-mono uppercase">
            <Zap className="w-4 h-4" />
            <span>Failover & Sync</span>
          </div>
          <h3 className="text-sm font-bold text-white">Store-and-Forward Gateway Sync</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            When field inspectors log damage in dead zones, the data hops to the nearest hill gateway. Packets are cached in non-volatile flash and auto-flushed to the central PostgreSQL database upon connectivity re-establishment.
          </p>
        </div>
      </div>
    </div>
  );
}
