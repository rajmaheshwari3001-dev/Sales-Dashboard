'use client';

import React from 'react';
import { MOCK_SALES_CHANNELS } from '@/lib/mockData';
import { TrendingUp, Zap, ArrowUpRight } from 'lucide-react';

interface SalesViewProps {
  searchQuery?: string;
}

export const SalesView: React.FC<SalesViewProps> = ({ searchQuery = '' }) => {
  const filteredChannels = MOCK_SALES_CHANNELS.filter(ch => 
    ch.channel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Vibrant Aurora channel colors
  const CHANNEL_COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#0EA5E9'];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-aurora rounded-3xl p-6 text-white shadow-glow-violet flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
        {/* Subtle glow orbs */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-20 w-32 h-32 bg-black/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <span className="bg-white/15 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
            Sales Performance Hub
          </span>
          <h2 className="text-2xl font-black tracking-tight mt-2">
            Multi-Channel Acquisition & Pipeline
          </h2>
          <p className="text-sm text-white/80 max-w-xl mt-1 font-medium">
            Real-time feed across web checkout, enterprise contracts, partner affiliates, and API integrations.
          </p>
        </div>

        <button 
          onClick={() => alert('Launching new enterprise sales entry...')}
          className="relative z-10 bg-white/15 backdrop-blur-md text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-white/25 transition-all border border-white/20 shadow-sm"
        >
          + Add Manual Order
        </button>
      </div>

      {/* Channel Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {(filteredChannels.length > 0 ? filteredChannels : MOCK_SALES_CHANNELS).map((ch, idx) => (
          <div key={ch.channel} className="surface-card surface-card-hover rounded-2xl p-5 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-muted uppercase">{ch.channel}</span>
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: CHANNEL_COLORS[idx % CHANNEL_COLORS.length] }} />
            </div>

            <p className="text-2xl font-extrabold text-luminous tabular-nums">
              ${ch.revenue.toLocaleString()}
            </p>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-emerald-light font-bold flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +{ch.growth}%
              </span>
              <span className="text-muted">{ch.share}% of total volume</span>
            </div>
          </div>
        ))}
      </div>

      {/* Funnel & Conversion Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 surface-card rounded-2xl p-6">
          <h3 className="text-base font-bold text-luminous mb-5 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent-light" /> Pipeline Conversion Funnel
          </h3>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold text-luminous mb-1.5">
                <span>Unique Visitors & Leads</span>
                <span>124,500 leads (100%)</span>
              </div>
              <div className="w-full h-2.5 bg-dark-200 rounded-full overflow-hidden">
                <div className="h-full bg-dark-400 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-luminous mb-1.5">
                <span>Product Demo / Cart Initialized</span>
                <span>18,400 carts (14.7%)</span>
              </div>
              <div className="w-full h-2.5 bg-dark-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber to-rose rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-luminous mb-1.5">
                <span>Checkout Completed & Paid</span>
                <span>5,230 paid orders (4.2%)</span>
              </div>
              <div className="w-full h-2.5 bg-dark-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-aurora rounded-full" style={{ width: '35%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6 space-y-5">
          <h3 className="text-base font-bold text-luminous flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-light" /> Sales Targets
          </h3>

          <div className="p-4 rounded-xl bg-dark-100 border border-surface-border">
            <p className="text-xs text-muted font-medium">Monthly Revenue Target</p>
            <p className="text-xl font-black text-luminous tabular-nums mt-0.5">$250,000.00</p>
            <div className="mt-3 w-full h-2 bg-dark-300 rounded-full">
              <div className="h-full bg-gradient-aurora rounded-full" style={{ width: '78%' }} />
            </div>
            <p className="text-[11px] text-accent-light font-bold mt-1.5 text-right">78% achieved</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-soft border border-emerald/20">
            <p className="text-xs text-emerald-light font-bold">Postman Auto-Reconciliation</p>
            <p className="text-xs text-luminous mt-1 font-medium">
              All webhooks active. 0 failed webhooks in last 24h.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
