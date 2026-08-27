'use client';

import React from 'react';
import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  Zap
} from 'lucide-react';

interface KPICardsProps {
  kpi: any;
  postmanEvents?: any[];
}

const ACCENTS = {
  accent: { 
    tile: 'bg-accent-soft text-accent-light', 
    bar: 'bg-gradient-to-b from-accent to-accent-dark',
    glow: 'shadow-glow-accent'
  },
  cyber: { 
    tile: 'bg-cyber-soft text-cyber-light', 
    bar: 'bg-gradient-to-b from-cyber to-cyber-dark',
    glow: 'shadow-glow-cyan'
  },
} as const;

export const KPICards: React.FC<KPICardsProps> = ({ kpi }) => {
  const cards: {
    label: string;
    value: number | undefined;
    money: boolean;
    period: string;
    icon: React.ElementType;
    accentKey: keyof typeof ACCENTS;
  }[] = [
    { label: 'Revenue', value: kpi?.TODAY_REVENUE, money: true, period: 'Today', icon: DollarSign, accentKey: 'accent' },
    { label: 'Sales', value: kpi?.TODAY_SALES, money: false, period: 'Today', icon: ShoppingBag, accentKey: 'cyber' },
    { label: 'Revenue', value: kpi?.MTD_REVENUE, money: true, period: 'Month to date', icon: TrendingUp, accentKey: 'accent' },
    { label: 'Sales', value: kpi?.mtd_sales, money: false, period: 'Month to date', icon: Zap, accentKey: 'cyber' },
  ];

  const format = (value: number | undefined, money: boolean) => {
    const n = Number(value) || 0;
    const num = n.toLocaleString('en-US', { maximumFractionDigits: 0 });
    return money ? `$${num}` : num;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const accent = ACCENTS[card.accentKey];
        return (
          <div
            key={`${card.period}-${card.label}`}
            style={{ animationDelay: `${i * 60}ms` }}
            className="group relative overflow-hidden glass-card glass-card-hover rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 animate-rise"
          >
            {/* Top gradient accent border */}
            <span className={`absolute top-0 left-0 right-0 h-[2px] ${accent.bar} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[11px] font-bold text-muted uppercase tracking-[0.08em]">{card.label}</p>
                <p className="text-[11px] font-medium text-dark-400 mt-0.5">{card.period}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${accent.tile} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                <Icon className="w-[18px] h-[18px]" />
              </div>
            </div>

            <h2 className="text-metric font-black text-luminous tabular-nums">
              {format(card.value, card.money)}
            </h2>

            <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-glass-border">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-neon" />
              </span>
              <span className="text-[11px] font-medium text-muted">Live · Supabase</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
