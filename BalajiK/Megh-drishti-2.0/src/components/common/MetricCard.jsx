import React from 'react';

export default function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendPositive,
  colorScheme = 'cyan', // cyan, red, orange, amber, emerald, blue
  onClick
}) {
  const colorMap = {
    cyan: {
      border: 'border-cyan-500/20 hover:border-cyan-500/40',
      iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]',
      bar: 'bg-cyan-500'
    },
    red: {
      border: 'border-red-500/30 hover:border-red-500/50',
      iconBg: 'bg-red-500/15 text-red-400 border-red-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]',
      bar: 'bg-red-500'
    },
    orange: {
      border: 'border-orange-500/25 hover:border-orange-500/45',
      iconBg: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(249,115,22,0.2)]',
      bar: 'bg-orange-500'
    },
    amber: {
      border: 'border-amber-500/25 hover:border-amber-500/45',
      iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]',
      bar: 'bg-amber-500'
    },
    emerald: {
      border: 'border-emerald-500/25 hover:border-emerald-500/45',
      iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]',
      bar: 'bg-emerald-500'
    },
    blue: {
      border: 'border-blue-500/20 hover:border-blue-500/40',
      iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      glow: 'group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]',
      bar: 'bg-blue-500'
    }
  };

  const scheme = colorMap[colorScheme] || colorMap.cyan;

  return (
    <div
      onClick={onClick}
      className={`group relative bg-[#10192d] border ${scheme.border} rounded-xl p-4 sm:p-5 transition-all duration-300 ${scheme.glow} ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
              {value}
            </span>
            {trend && (
              <span
                className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                  trendPositive ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
                }`}
              >
                {trend}
              </span>
            )}
          </div>
          {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
        </div>

        {Icon && (
          <div className={`p-2.5 rounded-lg border ${scheme.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Subtle indicator bar */}
      <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full ${scheme.bar} w-full opacity-60 group-hover:opacity-100 transition-opacity`} />
      </div>
    </div>
  );
}
