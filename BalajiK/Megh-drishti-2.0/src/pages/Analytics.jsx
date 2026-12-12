import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Calendar,
  CloudRain,
  ShieldCheck,
  FileSpreadsheet,
  Printer,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
  LineChart,
  Line
} from 'recharts';
import {
  NER_STATE_RISK_SUMMARY,
  RAIN_RISK_CORRELATION,
  RISK_TREND_DATA
} from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function Analytics() {
  const { roads, addToast } = useApp();
  const [dateFilter, setDateFilter] = useState('30d');
  const [showReportModal, setShowReportModal] = useState(false);

  const handleGenerateReport = () => {
    setShowReportModal(true);
    addToast('Executive Report Compiled', 'Ready for PDF export or regional task force distribution.', 'success');
  };

  const CustomStateTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0e1626] border border-slate-700 p-3 rounded-lg shadow-xl text-xs font-mono space-y-1">
          <p className="font-bold text-white border-b border-slate-800 pb-1">{data.state}</p>
          <div className="text-slate-300">Total Monitored: <strong className="text-white">{data.monitoredKm} km</strong></div>
          <div className="text-red-400">Critical Segments: <strong className="text-white">{data.criticalKm} km</strong></div>
          <div className="text-orange-400">High Risk Segments: <strong className="text-white">{data.highKm} km</strong></div>
          <div className="text-cyan-400">Average Risk Index: <strong className="text-white">{data.avgRiskScore} / 100</strong></div>
        </div>
      );
    }
    return null;
  };

  const CustomScatterTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0e1626] border border-slate-700 p-2.5 rounded-lg shadow-xl text-xs font-mono space-y-1">
          <p className="font-bold text-white border-b border-slate-800 pb-1">{data.road}</p>
          <div className="text-blue-400">24hr Precipitation: {data.rainMm} mm</div>
          <div className="text-amber-400">InSAR Displacement: {data.sarShiftMm} mm/wk</div>
          <div className="text-cyan-400">Composite Risk: {data.riskScore}/100 ({data.status})</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-black text-white tracking-wide">
              Geospatial Risk Analytics & Operational Reports
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              NER Corridor Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Correlation models between satellite SAR interferometric phase displacement, IMD rainfall, and empirical slope vulnerability.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
          {/* Date Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#0c1424] p-1 rounded-lg border border-slate-800 text-xs font-mono">
            {['today', '7d', '30d', 'all'].map((period) => (
              <button
                key={period}
                onClick={() => setDateFilter(period)}
                className={`px-2.5 py-1 rounded transition-colors uppercase ${
                  dateFilter === period
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Export Report Button */}
          <button
            onClick={handleGenerateReport}
            className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 transition-colors shadow-md shadow-cyan-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate Executive Report</span>
          </button>
        </div>
      </div>

      {/* Model Performance Accuracy KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#10192d] border border-surface-border p-4 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">AI Model Precision</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-2xl font-black text-emerald-400">94.2%</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">XGB-InSAR validation</span>
        </div>

        <div className="bg-[#10192d] border border-surface-border p-4 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Field Match Rate</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-2xl font-black text-cyan-400">92.6%</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">Ground-truth verified</span>
        </div>

        <div className="bg-[#10192d] border border-surface-border p-4 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">False Positive Rate</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-2xl font-black text-slate-200">5.8%</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">Low false alarms</span>
        </div>

        <div className="bg-[#10192d] border border-surface-border p-4 rounded-xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Avg Early Warning Lead</span>
          <div className="mt-1 flex items-baseline gap-1 font-mono">
            <span className="text-2xl font-black text-amber-400">4.2 hrs</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">Prior to slope collapse</span>
        </div>
      </div>

      {/* 2-Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Risk Across 8 North Eastern States */}
        <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Vulnerability by North Eastern State</h3>
              <p className="text-xs text-slate-400">Total monitored vs critical/high-risk kilometres</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">8 States</span>
          </div>

          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={NER_STATE_RISK_SUMMARY} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="state" stroke="#64748b" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" />
                <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
                <RechartsTooltip content={<CustomStateTooltip />} />
                <Bar dataKey="criticalKm" name="Critical Risk (km)" fill="#ef4444" stackId="a" />
                <Bar dataKey="highKm" name="High Risk (km)" fill="#f97316" stackId="a" />
                <Bar dataKey="safeKm" name="Safe Corridor (km)" fill="#10b981" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            <span className="text-red-400">Sikkim & Nagaland lead in critical escarpment vulnerability</span>
          </div>
        </div>

        {/* Chart 2: Rainfall vs InSAR Risk Correlation */}
        <div className="bg-[#10192d] border border-surface-border rounded-xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Precipitation vs. InSAR Ground Shift</h3>
              <p className="text-xs text-slate-400">Bubble size denotes composite risk score (0-100)</p>
            </div>
            <span className="text-[10px] font-mono text-blue-400">IMD Doppler + InSAR</span>
          </div>

          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  type="number"
                  dataKey="rainMm"
                  name="Rainfall (mm)"
                  unit="mm"
                  stroke="#64748b"
                  tick={{ fontSize: 10 }}
                />
                <YAxis
                  type="number"
                  dataKey="sarShiftMm"
                  name="InSAR Shift (mm/wk)"
                  unit="mm"
                  stroke="#64748b"
                  tick={{ fontSize: 10 }}
                />
                <ZAxis type="number" dataKey="riskScore" range={[60, 400]} />
                <RechartsTooltip content={<CustomScatterTooltip />} />
                <Scatter name="Highway Corridors" data={RAIN_RISK_CORRELATION}>
                  {RAIN_RISK_CORRELATION.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.riskScore >= 80 ? '#ef4444' :
                        entry.riskScore >= 70 ? '#f97316' :
                        entry.riskScore >= 50 ? '#f59e0b' : '#10b981'
                      }
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            <span>X-Axis: 24hr Rain (mm)</span>
            <span>Y-Axis: Sentinel-1 InSAR Shift (mm/wk)</span>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1424] border border-cyan-500/40 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 animate-slide-up">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-cyan-400 block">
                  Official Technical Briefing
                </span>
                <h3 className="text-lg font-bold text-white">
                  MEGH-DRISHTI 2.0 Regional Risk Assessment Summary
                </h3>
                <p className="text-xs text-slate-400 font-mono">Document Ref: MD-NER-2026-Q3-0091</p>
              </div>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 font-sans leading-relaxed">
              <p>
                <strong>Executive Summary:</strong> During the past 24-hour observation window, Sentinel-1 ascending pass confirmed severe interferometric phase coherence degradation along <strong>NH-10 (Sevoke - Gangtok)</strong> with localized subgrade displacement exceeding <strong>18.4 mm/week</strong> following 142mm of cumulative precipitation.
              </p>
              <div className="p-3 rounded-lg bg-[#11192e] border border-slate-800 font-mono space-y-1 text-[11px]">
                <div>• Total Strategic Corridors Monitored: 8 Corridors (896 km)</div>
                <div>• Critical Closures Enacted: 1 (NH-10 Sevoke - Gangtok)</div>
                <div>• Reroutes Active: 3 Corridors (NH-29, NH-6, NH-102)</div>
                <div>• ESP32 Offline Mesh Relay Packets Dispatched: 14 Packets</div>
                <div>• Field Ground-Truth Reports Processed: 3 Reports</div>
              </div>
              <p>
                <strong>Recommended Highway Authority Action:</strong> Maintain vehicular diversion via NH-717A (Reshi - Algarah corridor). Keep BRO Project Swastik clearing graders stationed at 29th Mile.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono"
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                  setShowReportModal(false);
                }}
                className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 shadow-md shadow-cyan-500/25"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
