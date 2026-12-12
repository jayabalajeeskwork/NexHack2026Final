import React from 'react';
import {
  Brain,
  CloudRain,
  Activity,
  Mountain,
  History,
  FileCheck2,
  Sparkles,
  Info,
  ExternalLink
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import RecommendationPill from '../common/RecommendationPill';

export default function AiRiskBreakdown({ road }) {
  if (!road) return null;

  const factorsList = [
    {
      key: 'rainfall',
      name: 'Precipitation Saturation',
      icon: CloudRain,
      color: 'text-blue-400',
      barColor: 'bg-blue-500',
      data: road.factors.rainfall
    },
    {
      key: 'sarMovement',
      name: 'Sentinel-1 InSAR Ground Shift',
      icon: Activity,
      color: 'text-amber-400',
      barColor: 'bg-amber-500',
      data: road.factors.sarMovement
    },
    {
      key: 'terrainSlope',
      name: 'DEM Slope Gradient',
      icon: Mountain,
      color: 'text-emerald-400',
      barColor: 'bg-emerald-500',
      data: road.factors.terrainSlope
    },
    {
      key: 'historicalFailures',
      name: 'Historical Slide Frequency',
      icon: History,
      color: 'text-purple-400',
      barColor: 'bg-purple-500',
      data: road.factors.historicalFailures
    },
    {
      key: 'fieldReports',
      name: 'Field Verification Ground Truth',
      icon: FileCheck2,
      color: 'text-cyan-400',
      barColor: 'bg-cyan-500',
      data: road.factors.fieldReports
    }
  ];

  return (
    <div className="bg-[#10192d] border border-cyan-500/20 rounded-xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                AI Risk Intelligence
              </h2>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                XGB-InSAR v2.4
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Corridor Focus: <span className="text-slate-200 font-semibold">{road.shortName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <StatusBadge status={road.riskCategory} size="md" />
          <RecommendationPill action={road.recommendedAction} size="sm" />
        </div>
      </div>

      {/* Top Score Banner */}
      <div className="mt-4 p-3.5 rounded-lg bg-[#0c1424] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
            Composite AI Hazard Index
          </span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-3xl sm:text-4xl font-black font-mono text-white">
              {road.riskScore}
            </span>
            <span className="text-sm font-semibold text-slate-400 font-mono">/ 100</span>
            <span className={`text-xs font-bold uppercase ml-2 ${
              road.riskCategory === 'CRITICAL' ? 'text-red-400' :
              road.riskCategory === 'HIGH' ? 'text-orange-400' :
              road.riskCategory === 'MODERATE' ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              [{road.riskCategory}]
            </span>
          </div>
        </div>

        <div className="flex-1 max-w-md">
          <p className="text-xs text-slate-300 leading-relaxed italic">
            "{road.summary}"
          </p>
        </div>
      </div>

      {/* 5 Factors Breakdown */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 font-mono border-b border-slate-800/60 pb-1">
          <span>RISK CONTRIBUTOR</span>
          <span>WEIGHT & CONFIDENCE</span>
        </div>

        {factorsList.map((item) => {
          const Icon = item.icon;
          const score = item.data?.score || 50;

          return (
            <div key={item.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                  <span className="text-slate-200 font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-slate-400">{item.data?.value}</span>
                  <span className="text-slate-500">[{item.data?.weight}]</span>
                  <span className="text-white font-bold w-12 text-right">{score}%</span>
                </div>
              </div>

              {/* Progress Track */}
              <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.barColor} transition-all duration-500 rounded-full`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Note regarding FastAPI Integration */}
      <div className="mt-4 pt-3 border-t border-slate-800/70 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Calculated via InSAR Phase Drift + Rainfall Decay Model</span>
        </div>
        <span className="font-mono text-cyan-400 text-[10px] hidden sm:inline">
          FastAPI: /api/v1/roads/{road.id}/risk-breakdown
        </span>
      </div>
    </div>
  );
}
