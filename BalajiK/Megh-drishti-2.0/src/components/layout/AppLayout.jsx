import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import ToastContainer from './ToastContainer';

export default function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col">
      {/* Sidebar Navigation */}
      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col flex-1 min-h-screen">
        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* Page Viewport */}
        <main className="flex-1 p-3 sm:p-5 md:p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Tactical Footer */}
        <footer className="mt-auto border-t border-surface-border py-3 px-4 sm:px-6 bg-[#090e1a] text-slate-500 text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">MEGH-DRISHTI 2.0</span>
            <span>•</span>
            <span>SIH 2026 Prototype — Ministry of Development of North Eastern Region</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="text-cyan-400">Sentinel-1 InSAR + ESP32 BLE Mesh</span>
            <span>•</span>
            <span className="text-emerald-400">v2.0.4 PROD-DEMO</span>
          </div>
        </footer>
      </div>

      {/* Global Notifications */}
      <ToastContainer />
    </div>
  );
}
