import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  AlertTriangle,
  ClipboardCheck,
  Share2,
  BarChart3,
  Settings,
  ShieldAlert,
  Compass,
  Radio,
  ExternalLink,
  Info,
  LogOut
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Live Risk Map', path: '/map', icon: MapPin },
  { name: 'Road Details', path: '/roads', icon: Compass },
  { name: 'Alerts & Incidents', path: '/alerts', icon: AlertTriangle, badgeKey: 'alerts' },
  { name: 'Field Verification', path: '/verification', icon: ClipboardCheck, badgeKey: 'verifications' },
  { name: 'Offline BLE Mesh', path: '/mesh', icon: Share2, specialTag: 'ESP32' },
  { name: 'Analytics & Reports', path: '/analytics', icon: BarChart3 },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }) {
  const { alerts, pendingVerifications, user, logout } = useApp();
  const navigate = useNavigate();

  const activeAlerts = alerts.filter((a) => a.status === 'ACTIVE').length;
  const pendingTasks = pendingVerifications.length;

  const handleNavClick = () => {
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Sidebar Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#0a101f] border-r border-surface-border flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Upper: Brand Header + Nav links */}
        <div>
          {/* Brand area */}
          <div className="p-4 border-b border-surface-border">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-cyan-900/30">
                <Radio className="w-5 h-5 text-cyan-200" />
              </div>
              <div>
                <h1 className="text-sm font-extrabold tracking-wider text-white">
                  MEGH-DRISHTI <span className="text-cyan-400">2.0</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-mono tracking-tight">
                  SIH 2026 Prototype
                </p>
              </div>
            </div>
            <div className="mt-3 py-1.5 px-2.5 rounded bg-surface-card border border-surface-border text-[11px] text-slate-400 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Zone:</span>
              <span className="text-cyan-400 font-mono font-bold">North East (NER)</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1.5 overflow-y-auto max-h-[calc(100vh-280px)]">
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
              Mission Operations
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 border border-cyan-500/40 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-surface-cardHover/60'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </div>

                  {/* Badges */}
                  {item.badgeKey === 'alerts' && activeAlerts > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                      {activeAlerts}
                    </span>
                  )}
                  {item.badgeKey === 'verifications' && pendingTasks > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      {pendingTasks}
                    </span>
                  )}
                  {item.specialTag && (
                    <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                      {item.specialTag}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Lower: Operational Health & User Profile */}
        <div className="p-3 border-t border-surface-border space-y-3 bg-[#080d19]">
          {/* Quick Sentinel & Mesh Status */}
          <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                InSAR AI Pipeline
              </span>
              <span className="text-emerald-400 font-mono font-semibold">Active</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400">ESP32 Hill Mesh</span>
              <span className="text-cyan-400 font-mono font-semibold">8 Nodes</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full w-full"></div>
            </div>
          </div>

          {/* User profile / Logout */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 font-bold text-xs shrink-0">
                {user?.name ? user.name[0] : 'O'}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-200 truncate">{user?.name || 'Officer'}</p>
                <p className="text-[10px] text-slate-400 truncate font-mono">Mission Director</p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="p-1.5 rounded-md hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
