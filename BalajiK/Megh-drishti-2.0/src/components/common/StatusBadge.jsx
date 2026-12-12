import React from 'react';

export default function StatusBadge({ status, size = 'md', className = '' }) {
  const norm = (status || 'SAFE').toUpperCase();

  const styles = {
    SAFE: {
      bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]'
    },
    LOW: {
      bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]'
    },
    MODERATE: {
      bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
    },
    MEDIUM: {
      bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
    },
    HIGH: {
      bg: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
      dot: 'bg-orange-400 shadow-[0_0_8px_#f97316]'
    },
    CRITICAL: {
      bg: 'bg-red-500/15 text-red-400 border-red-500/40 animate-pulse-subtle',
      dot: 'bg-red-400 shadow-[0_0_10px_#ef4444]'
    },
    ONLINE: {
      bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      dot: 'bg-emerald-400'
    },
    OFFLINE: {
      bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      dot: 'bg-rose-400'
    },
    ACTIVE: {
      bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      dot: 'bg-amber-400'
    },
    RESOLVED: {
      bg: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
      dot: 'bg-slate-400'
    }
  };

  const current = styles[norm] || styles.SAFE;
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : size === 'lg' ? 'text-sm px-3 py-1.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium tracking-wide border rounded-full font-mono uppercase ${current.bg} ${sizeClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`}></span>
      {norm}
    </span>
  );
}
