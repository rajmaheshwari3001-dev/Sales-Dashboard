'use client';

import React from 'react';
import { DollarSign, ShoppingBag, TrendingUp, Zap } from 'lucide-react';
import { StatCard } from './StatCard';
import { RevenueChartCard, CategoryChartCard } from './ChartsSection';
import { TransactionsTable } from './TransactionsTable';
import { RevenueDataPoint, Transaction, CategoryDistribution } from '@/lib/types';

interface DashboardOverviewProps {
  kpi: any;
  revenueData: RevenueDataPoint[];
  transactions: Transaction[];
  searchQuery: string;
  categories?: CategoryDistribution[];
  onOpenCustomerAdmin?: (name?: string) => void;
}

const money = (v: number | undefined) =>
  `$${(Number(v) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const count = (v: number | undefined) =>
  (Number(v) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  kpi,
  revenueData,
  transactions,
  searchQuery,
  categories,
  onOpenCustomerAdmin,
}) => {
  const revenueSeries = revenueData?.map((d) => d.revenue) ?? [];
  const ordersSeries = revenueData?.map((d) => d.orders) ?? [];

  return (
    <div className="space-y-6">
      {/* ── Top row: 4 KPI Cards (Bento Style) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          label="Revenue"
          period="Today"
          value={money(kpi?.TODAY_REVENUE)}
          icon={DollarSign}
          accentKey="violet"
          size="compact"
          sparkData={revenueSeries}
          delay={0}
        />
        <StatCard
          label="Sales"
          period="Today"
          value={count(kpi?.TODAY_SALES)}
          icon={ShoppingBag}
          accentKey="amber"
          size="compact"
          sparkData={ordersSeries}
          delay={40}
        />
        <StatCard
          label="Revenue"
          period="Month to date"
          value={money(kpi?.MTD_REVENUE)}
          icon={TrendingUp}
          accentKey="emerald"
          size="compact"
          sparkData={revenueSeries}
          delay={80}
        />
        <StatCard
          label="Sales"
          period="Month to date"
          value={count(kpi?.mtd_sales)}
          icon={Zap}
          accentKey="rose"
          size="compact"
          sparkData={ordersSeries}
          delay={120}
        />
      </div>

      {/* ── Middle row: Charts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChartCard revenueData={revenueData} />
        </div>
        <div className="lg:col-span-1">
          <CategoryChartCard categories={categories} />
        </div>
      </div>

      {/* ── Bottom row: Transactions ── */}
      <TransactionsTable
        transactions={transactions}
        searchQuery={searchQuery}
        onOpenCustomerAdmin={onOpenCustomerAdmin}
      />
    </div>
  );
};
