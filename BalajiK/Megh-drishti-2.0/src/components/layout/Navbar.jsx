import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radio,
  Satellite,
  CloudRain,
  Share2,
  Bell,
  Menu,
  X,
  Wifi,
  WifiOff,
  User,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen }) {
  const {
    user,
    logout,
    alerts,
    isInternetOnline,
    setIsInternetOnline,
    systemStatus,
    addToast
  } = useApp();

  const navigate = useNavigate();
  const activeAlertsCount = alerts.filter((a) => a.status === 'ACTIVE').length;

  const toggleInternet = () => {
    const nextState = !isInternetOnline;
    setIsInternetOnline(nextState);
    if (!nextState) {
      addToast(
        'Internet Blackout Mode Enabled',
        'System has fallen back to ESP32 + BLE Offline Mesh for hill highway communications.',
        'warning'
      );
    } else {
      addToast(
        'Internet Connectivity Restored',
        'Cloud synchronizer re-established with central GIS servers.',
        'success'
      );
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0c1322]/95 backdrop-blur-md border-b border-surface-border">
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Brand title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-surface-card text-slate-300 hover:text-white border border-surface-border"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="cursor-pointer" onClick={() => navigate('/')}>
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Radio className="w-4 h-4 text-cyan-400" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-[#0c1322] animate-pulse"></span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-wider text-white">
                    MEGH-DRISHTI <span className="text-cyan-400">2.0</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 font-mono">
                    NER Ops
                  </span>
                </div>
                <p className="hidden md:block text-[11px] text-slate-400 tracking-tight font-medium">
                  AI-Powered Road Risk Intelligence — North Eastern Region
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live System Status Pills */}
        <div className="hidden xl:flex items-center gap-2 text-xs font-mono">
          {/* AI Engine Status */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111c30] border border-slate-800 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Engine:</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {systemStatus.aiEngine.status}
            </span>
          </div>

          {/* Satellite Data */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111c30] border border-slate-800 text-slate-300">
            <Satellite className="w-3.5 h-3.5 text-blue-400" />
            <span>SAR InSAR:</span>
            <span className="text-blue-300 font-semibold">12m Sync</span>
          </div>

          {/* Weather */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111c30] border border-slate-800 text-slate-300">
            <CloudRain className="w-3.5 h-3.5 text-indigo-400" />
            <span>Weather:</span>
            <span className="text-indigo-300 font-semibold">Doppler Live</span>
          </div>

          {/* Mesh Status */}
          <div
            onClick={() => navigate('/mesh')}
            className="cursor-pointer flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111c30] border border-slate-800 text-slate-300 hover:border-purple-500/50 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-purple-400" />
            <span>BLE Mesh:</span>
            <span className="text-purple-300 font-semibold">8 Nodes</span>
          </div>
        </div>

        {/* Right: Simulation Controls & User Profile */}
        <div className="flex items-center gap-2.5">
          {/* Internet Online/Offline Blackout Toggle (Interactive Demo Differentiator) */}
          <button
            onClick={toggleInternet}
            title="Toggle internet connectivity to demonstrate ESP32 Bluetooth Mesh offline resilience"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isInternetOnline
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/20'
                : 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_12px_rgba(239,68,68,0.3)] animate-pulse'
            }`}
          >
            {isInternetOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Internet: Online</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-rose-400" />
                <span>Internet: Offline (Mesh Active)</span>
              </>
            )}
          </button>

          {/* Alerts Notification Bell */}
          <button
            onClick={() => navigate('/alerts')}
            className="relative p-2 rounded-lg bg-surface-card hover:bg-surface-cardHover text-slate-300 hover:text-white border border-surface-border transition-colors"
            title={`${activeAlertsCount} active road alerts`}
          >
            <Bell className="w-4 h-4" />
            {activeAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#0c1322]">
                {activeAlertsCount}
              </span>
            )}
          </button>

          {/* User Profile info */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
              <User className="w-3.5 h-3.5" />
            </div>
            <div className="text-left leading-tight hidden md:block">
              <p className="text-xs font-semibold text-slate-200">{user?.name || 'Duty Officer'}</p>
              <p className="text-[10px] text-cyan-400 font-mono">BRO / BRTF Taskforce</p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            title="Sign out of Mission Control"
            className="p-2 rounded-lg bg-surface-card hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-surface-border transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
