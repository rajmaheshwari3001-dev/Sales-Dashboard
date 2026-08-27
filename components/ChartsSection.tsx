'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';
import { RevenueDataPoint, CategoryDistribution } from '@/lib/types';
import { MOCK_CATEGORY_DISTRIBUTION } from '@/lib/mockData';
import { TrendingUp, PieChart as PieIcon, BarChart2, LineChart } from 'lucide-react';

// Vibrant Aurora category colors
export const AURORA_CATEGORY_COLORS = ['#8B5CF6', '#F43F5E', '#F59E0B', '#10B981', '#0EA5E9'];

// Custom tooltip with solid surface styling
const RevenueTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  return (
    <div className="surface-elevated rounded-xl px-3.5 py-2.5 text-xs min-w-[160px]">
      <p className="font-bold text-luminous mb-2">{label}</p>
      <div className="flex items-center gap-2 mb-1.5">
        <span className="w-2 h-2 rounded-full bg-accent" />
        <span className="text-muted">Revenue</span>
        <span className="ml-auto font-black text-luminous tabular-nums">
          ${Number(point.revenue || 0).toLocaleString()}
        </span>
      </div>
      {point.orders != null && (
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose" />
          <span className="text-muted">Orders</span>
          <span className="ml-auto font-black text-luminous tabular-nums">
            {Number(point.orders).toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   Revenue Performance — full surface card.
   ───────────────────────────────────────────────────────────── */
export const RevenueChartCard: React.FC<{ revenueData: RevenueDataPoint[] }> = ({ revenueData }) => {
  const hasRevenue = Array.isArray(revenueData) && revenueData.length > 0;

  return (
    <div className="surface-card rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-light flex items-center justify-center shrink-0">
            <TrendingUp className="w-[18px] h-[18px]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-luminous tracking-tight">Revenue Performance</h3>
            <p className="text-xs text-muted mt-0.5">Daily revenue trend from the live sales feed</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-luminous bg-accent-soft px-2.5 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-accent" /> Revenue
        </div>
      </div>

      <div className="flex-1 min-h-[260px] w-full">
        {hasRevenue ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.35} />
                  <stop offset="50%" stopColor="#F43F5E" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="revenueStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#F43F5E" />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="#27272A" strokeWidth={1} strokeDasharray="4 4" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                dy={8}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                width={56}
                tickFormatter={(value) => `$${value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value}`}
              />
              <Tooltip content={<RevenueTooltip />} cursor={{ stroke: '#8B5CF6', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="url(#revenueStroke)"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#revenueFill)"
                activeDot={{ r: 5, fill: '#8B5CF6', stroke: '#18181B', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-muted">
            <LineChart className="w-10 h-10 text-dark-300 mb-2" />
            <p className="text-sm font-semibold text-luminous">No revenue data yet</p>
            <p className="text-xs">Waiting on the live Supabase feed.</p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   Category Breakdown — donut / bar toggle.
   ───────────────────────────────────────────────────────────── */
export const CategoryChartCard: React.FC<{ categories?: CategoryDistribution[] }> = ({
  categories = MOCK_CATEGORY_DISTRIBUTION
}) => {
  const [chartType, setChartType] = useState<'donut' | 'bar'>('donut');

  return (
    <div className="surface-card rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-base font-bold text-luminous tracking-tight">Category Breakdown</h3>
          <p className="text-xs text-muted mt-0.5">Sales proportion</p>
        </div>

        <div className="flex items-center bg-dark-200 p-1 rounded-xl">
          <button
            onClick={() => setChartType('donut')}
            className={`p-1.5 rounded-lg transition-all ${chartType === 'donut' ? 'bg-accent text-white shadow-xs' : 'text-dim hover:text-muted'}`}
            title="Donut View"
          >
            <PieIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-lg transition-all ${chartType === 'bar' ? 'bg-accent text-white shadow-xs' : 'text-dim hover:text-muted'}`}
            title="Bar View"
          >
            <BarChart2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[180px] w-full flex items-center justify-center my-1">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'donut' ? (
            <PieChart>
              <Pie
                data={categories}
                cx="50%"
                cy="50%"
                innerRadius={54}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {categories.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={AURORA_CATEGORY_COLORS[index % AURORA_CATEGORY_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E1E22',
                  borderRadius: '0.75rem',
                  border: '1px solid #3F3F46',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#FAFAFA'
                }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Sales']}
                itemStyle={{ color: '#FAFAFA' }}
              />
            </PieChart>
          ) : (
            <BarChart data={categories} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#27272A" strokeDasharray="4 4" />
              <XAxis dataKey="name" tick={{ fill: '#A1A1AA', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#A1A1AA', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(139,92,246,0.08)' }}
                contentStyle={{
                  backgroundColor: '#1E1E22',
                  borderRadius: '0.75rem',
                  border: '1px solid #3F3F46',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#FAFAFA'
                }}
                itemStyle={{ color: '#FAFAFA' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {categories.map((_entry, index) => (
                  <Cell key={`bar-cell-${index}`} fill={AURORA_CATEGORY_COLORS[index % AURORA_CATEGORY_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-2 pt-3 mt-1 border-t border-surface-border">
        {categories.slice(0, 4).map((cat, idx) => (
          <div key={cat.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: AURORA_CATEGORY_COLORS[idx % AURORA_CATEGORY_COLORS.length] }} />
              <span className="font-medium text-muted truncate">{cat.name}</span>
            </div>
            <span className="font-bold text-luminous tabular-nums">{cat.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
