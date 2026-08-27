'use client';

import React from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

type AccentKey = 'violet' | 'rose' | 'amber' | 'emerald';

const ACCENTS: Record<AccentKey, { tile: string; stroke: string; fill: string; dot: string }> = {
  violet:  { tile: 'bg-accent-soft text-accent-light', stroke: '#A78BFA', fill: '#8B5CF6', dot: 'bg-accent' },
  rose:    { tile: 'bg-rose-soft text-rose-light',     stroke: '#FB7185', fill: '#F43F5E', dot: 'bg-rose' },
  amber:   { tile: 'bg-amber-soft text-amber-light',   stroke: '#FBBF24', fill: '#F59E0B', dot: 'bg-amber' },
  emerald: { tile: 'bg-emerald-soft text-emerald-light', stroke: '#34D399', fill: '#10B981', dot: 'bg-emerald' },
};

interface StatCardProps {
  label: string;
  period: string;
  value: string;
  icon: React.ElementType;
  accentKey?: AccentKey;
  size?: 'hero' | 'compact';
  sparkData?: number[];
  delay?: number;
  liveText?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  period,
  value,
  icon: Icon,
  accentKey = 'violet',
  size = 'compact',
  sparkData = [],
  delay = 0,
  liveText = 'Live',
}) => {
  const accent = ACCENTS[accentKey];
  const isHero = size === 'hero';
  const gradientId = `spark-${label}-${period}`.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  const chartData = sparkData.map((v, i) => ({ i, v }));
  const hasSpark = chartData.length > 1;

  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="group relative overflow-hidden surface-card surface-card-hover rounded-2xl p-5 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 animate-rise"
    >
      {/* Top gradient accent border */}
      <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold text-muted uppercase tracking-[0.08em]">{label}</p>
          <p className="text-[11px] font-medium text-dim mt-0.5">{period}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${accent.tile} flex items-center justify-center group-hover:scale-105 transition-transform shrink-0`}>
          <Icon className="w-[18px] h-[18px]" />
        </div>
      </div>

      {/* Value */}
      <h2 className={`${isHero ? 'text-3xl' : 'text-2xl'} font-black text-luminous tabular-nums leading-none mt-4`}>
        {value}
      </h2>

      {/* Spacer */}
      <div className="flex-1 min-h-[12px]" />

      {/* Sparkline */}
      {hasSpark && (
        <div className={`-mx-1 ${isHero ? 'h-[56px]' : 'h-[44px]'}`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accent.fill} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={accent.fill} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={accent.stroke}
                strokeWidth={2}
                fill={`url(#${gradientId})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Footer live indicator */}
      <div className="flex items-center gap-1.5 pt-3 mt-3 border-t border-surface-border">
        <span className="relative flex h-1.5 w-1.5">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${accent.dot} opacity-60`} />
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${accent.dot}`} />
        </span>
        <span className="text-[10px] font-bold text-dim uppercase tracking-wider">{liveText}</span>
      </div>
    </div>
  );
};
