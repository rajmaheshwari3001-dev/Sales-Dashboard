import { createClient } from '@supabase/supabase-js';
import { MOCK_KPI_DATA, MOCK_REVENUE_CHART_DATA, MOCK_TRANSACTIONS } from './mockData';
import { KPISummary, RevenueDataPoint, Transaction, DateRange, ApiConnectionState } from './types';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mldrttohgryxwwqhtrxj.supabase.co';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sZHJ0dG9oZ3J5eHd3cWh0cnhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYyNjMyOTIsImV4cCI6MjEwMTgzOTI5Mn0.oxFsygd31QRsNTJs4KJE626Mm9YEekX57pgfgEFNpwg';

// Clean base URL for standard Supabase client initialization
let baseUrl = rawUrl;
try {
  const urlObj = new URL(rawUrl);
  baseUrl = `${urlObj.protocol}//${urlObj.host}`;
} catch (e) {
  baseUrl = 'https://mldrttohgryxwwqhtrxj.supabase.co';
}

export const supabase = createClient(baseUrl, anonKey);

export async function fetchSalesDashboardData(): Promise<{
  kpi: any;
  chart: any;
  monthly: any;
  leaderboard: any;
  connectionStatus: ApiConnectionState['supabaseStatus'];
  message: string;
}> {
  try {
    const { data: rpcData, error: rpcError } = await supabase.rpc('get_sale_dashboard', { report_date: '2026-05-18' });
    if (!rpcError && rpcData && rpcData.length > 0) {
      const metrics = rpcData[0];

      // The RPC returns daily rows as { order_date, no_of_sales, total_revenue }.
      // Map them into the { date, revenue, orders } shape the revenue chart expects.
      const chart = Array.isArray(metrics.daily_metrics)
        ? metrics.daily_metrics.map((d: any) => ({
            date: d.order_date,
            revenue: Number(d.total_revenue) || 0,
            orders: Number(d.no_of_sales) || 0,
          }))
        : [];

      return {
        kpi: metrics.kpi_cards,
        chart,
        monthly: metrics.monthly_metrics,
        leaderboard: metrics.leaderboard_metrics,
        connectionStatus: 'connected',
        message: 'Connected via Supabase RPC (get_sale_dashboard)'
      };
    }
  } catch (error) {
    console.error('Supabase live fetch exception:', error);
  }

  // Fallback to empty state
  return {
    kpi: null,
    chart: [],
    monthly: [],
    leaderboard: [],
    connectionStatus: 'fallback',
    message: 'Active (Fallback Mode)'
  };
}


