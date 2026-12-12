import React from 'react';
import { CheckCircle2, Clock, Shuffle, AlertOctagon } from 'lucide-react';

export default function RecommendationPill({ action, size = 'md', showDescription = false }) {
  const norm = (action || 'GO').toUpperCase();

  const configs = {
    GO: {
      label: 'GO',
      icon: CheckCircle2,
      style: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]',
      desc: 'All clear. Standard speeds.'
    },
    WAIT: {
      label: 'WAIT',
      icon: Clock,
      style: 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]',
      desc: 'Caution: Monitor updates.'
    },
    REROUTE: {
      label: 'REROUTE',
      icon: Shuffle,
      style: 'bg-orange-500/20 text-orange-300 border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.3)]',
      desc: 'High risk ahead. Divert traffic.'
    },
    AVOID: {
      label: 'AVOID',
      icon: AlertOctagon,
      style: 'bg-red-500/25 text-red-300 border-red-500/60 shadow-[0_0_18px_rgba(239,68,68,0.4)] animate-pulse-subtle',
      desc: 'Critical failure / Road blocked.'
    }
  };

  const config = configs[norm] || configs.GO;
  const Icon = config.icon;

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1 gap-1',
    md: 'text-sm px-3.5 py-1.5 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5 font-bold tracking-wider'
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <div
        className={`inline-flex items-center font-semibold rounded-lg border backdrop-blur-sm ${config.style} ${sizeStyles[size] || sizeStyles.md}`}
      >
        <Icon className={size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
        <span>ACTION: {config.label}</span>
      </div>
      {showDescription && (
        <span className="text-xs text-slate-400 pl-1">{config.desc}</span>
      )}
    </div>
  );
}
