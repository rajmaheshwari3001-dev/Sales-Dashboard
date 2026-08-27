'use client';

import React from 'react';
import { BarChart3, PieChart, TrendingUp, Users, Calendar, ArrowUpRight } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const REGION_COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#0EA5E9'];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 surface-card p-6 rounded-3xl">
        <div>
          <h2 className="text-xl font-bold text-luminous tracking-tight flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-accent-light" /> Deep Analytics & Cohorts
          </h2>
          <p className="text-xs text-muted">Customer Lifetime Value (LTV), Churn, and Growth Metrics</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-light bg-emerald-soft px-3 py-1.5 rounded-full border border-emerald/20">
            Model: Predictive Retention v2.4
          </span>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="surface-card surface-card-hover rounded-2xl p-6">
          <p className="text-xs text-muted uppercase font-bold tracking-wider">Avg Customer LTV</p>
          <h3 className="text-3xl font-extrabold text-luminous mt-2 tabular-nums">$4,850.00</h3>
          <span className="inline-flex items-center gap-1 text-xs text-emerald-light font-bold mt-3">
            <ArrowUpRight className="w-3.5 h-3.5" /> +18.4% YoY
          </span>
        </div>

        <div className="surface-card surface-card-hover rounded-2xl p-6">
          <p className="text-xs text-muted uppercase font-bold tracking-wider">Customer Retention Rate</p>
          <h3 className="text-3xl font-extrabold text-luminous mt-2 tabular-nums">92.4%</h3>
          <span className="inline-flex items-center gap-1 text-xs text-emerald-light font-bold mt-3">
            <ArrowUpRight className="w-3.5 h-3.5" /> Churn rate low (1.6%)
          </span>
        </div>

        <div className="surface-card surface-card-hover rounded-2xl p-6">
          <p className="text-xs text-muted uppercase font-bold tracking-wider">Net Revenue Retention</p>
          <h3 className="text-3xl font-extrabold text-luminous mt-2 tabular-nums">118%</h3>
          <span className="inline-flex items-center gap-1 text-xs text-emerald-light font-bold mt-3">
            <ArrowUpRight className="w-3.5 h-3.5" /> Expansion MRR active
          </span>
        </div>
      </div>

      {/* Regional Cohort breakdown */}
      <div className="surface-card rounded-2xl p-6">
        <h3 className="text-base font-bold text-luminous mb-5">Regional Sales Velocity</h3>
        
        <div className="space-y-5">
          {[
            { region: 'North America (US & CA)', revenue: '$112,400', share: 58 },
            { region: 'Europe (UK, DE, FR)', revenue: '$48,200', share: 25 },
            { region: 'Asia-Pacific (JP, SG, AU)', revenue: '$24,100', share: 12 },
            { region: 'Latin America & ROW', revenue: '$10,100', share: 5 },
          ].map((item, idx) => (
            <div key={item.region} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-luminous">
                <span>{item.region}</span>
                <span className="tabular-nums">{item.revenue} ({item.share}%)</span>
              </div>
              <div className="w-full h-2.5 bg-dark-200 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500" 
                  style={{ width: `${item.share}%`, backgroundColor: REGION_COLORS[idx] }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
