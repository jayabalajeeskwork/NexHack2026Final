import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
import { PieChart as PieIcon, TrendingUp, Calendar } from 'lucide-react';
import { RISK_TREND_DATA } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export default function RiskCharts() {
  const { roads } = useApp();
  const [trendRange, setTrendRange] = useState('7d');

  // Compute distribution from dynamic roads state
  const distributionData = [
    { name: 'Critical', value: roads.filter((r) => r.riskCategory === 'CRITICAL').length, color: '#ef4444' },
    { name: 'High', value: roads.filter((r) => r.riskCategory === 'HIGH').length, color: '#f97316' },
    { name: 'Moderate', value: roads.filter((r) => r.riskCategory === 'MODERATE').length, color: '#f59e0b' },
    { name: 'Safe', value: roads.filter((r) => r.riskCategory === 'SAFE').length, color: '#10b981' }
  ];

  const totalRoads = roads.length;

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const pct = Math.round((data.value / totalRoads) * 100);
      return (
        <div className="bg-[#0e1626] border border-slate-700 p-2.5 rounded-lg shadow-xl text-xs font-mono">
          <div className="flex items-center gap-2 font-bold" style={{ color: data.payload.color }}>
            <span className="w-2 h-2 rounded-full" style={{ background: data.payload.color }} />
            {data.name} Risk: {data.value} Corridors
          </div>
          <p className="text-slate-300 mt-1">{pct}% of monitored NER network</p>
        </div>
      );
    }
    return null;
  };

  const CustomLineTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0e1626] border border-slate-700 p-2.5 rounded-lg shadow-xl text-xs font-mono space-y-1">
          <p className="font-bold text-white border-b border-slate-800 pb-1">{label}</p>
          {payload.map((entry, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4">
              <span className="capitalize" style={{ color: entry.color }}>
                {entry.name}:
              </span>
              <span className="font-bold text-white">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Donut Chart: Road Risk Distribution */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                <PieIcon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white">Road Risk Distribution</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Total: {totalRoads} Segments</span>
          </div>

          <div className="relative h-56 mt-2 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#0c1322" strokeWidth={2} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-extrabold text-white font-mono">{totalRoads}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                Segments
              </span>
            </div>
          </div>
        </div>

        {/* Legend Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80">
          {distributionData.map((item) => (
            <div key={item.name} className="p-1.5 rounded bg-surface-card border border-surface-border flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
              <div className="text-[11px] leading-tight">
                <p className="text-slate-400">{item.name}</p>
                <p className="font-bold text-white font-mono">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Line Chart: Risk Trend */}
      <div className="bg-[#10192d] border border-surface-border rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white">Risk Trend Over Time</h3>
            </div>

            {/* Time Filter buttons */}
            <div className="flex items-center gap-1 text-[11px] font-mono bg-surface-card p-0.5 rounded border border-surface-border">
              {['7d', '30d'].map((r) => (
                <button
                  key={r}
                  onClick={() => setTrendRange(r)}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    trendRange === r
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="h-56 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={RISK_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
                <RechartsTooltip content={<CustomLineTooltip />} />
                <Line
                  type="monotone"
                  dataKey="critical"
                  name="Critical"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#ef4444' }}
                />
                <Line
                  type="monotone"
                  dataKey="high"
                  name="High"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#f97316' }}
                />
                <Line
                  type="monotone"
                  dataKey="moderate"
                  name="Moderate"
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                  dot={{ r: 2, fill: '#f59e0b' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Legend Summary */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Critical Trajectory
          </span>
          <span className="text-amber-300">
            Monsoon Peak Inflow Active (+33% over 7 days)
          </span>
        </div>
      </div>
    </div>
  );
}
