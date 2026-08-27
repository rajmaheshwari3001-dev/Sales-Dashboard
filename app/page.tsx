'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { TopNav } from '@/components/TopNav';
import { Footer } from '@/components/Footer';
import { DashboardOverview } from '@/components/DashboardOverview';
import { SalesView } from '@/components/SalesView';
import { AnalyticsView } from '@/components/AnalyticsView';
import { CustomersView } from '@/components/CustomersView';
import { SettingsView } from '@/components/SettingsView';
import { CustomerAdminModal } from '@/components/CustomerAdminModal';

import { 
  ActiveTab, 
  DateRange, 
  KPISummary, 
  RevenueDataPoint, 
  Transaction, 
  PostmanSyncEvent, 
  ApiConnectionState,
  CustomerRecord 
} from '@/lib/types';
import { 
  MOCK_KPI_DATA, 
  MOCK_REVENUE_CHART_DATA, 
  MOCK_TRANSACTIONS, 
  MOCK_POSTMAN_EVENTS,
  MOCK_CUSTOMERS 
} from '@/lib/mockData';
import { fetchSalesDashboardData } from '@/lib/supabaseClient';
import { fetchPostmanSyncFeed } from '@/lib/postmanClient';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Customer Admin Window state
  const [isCustomerAdminOpen, setIsCustomerAdminOpen] = useState<boolean>(false);
  const [selectedAdminCustomer, setSelectedAdminCustomer] = useState<CustomerRecord | null>(null);

  // Data states
  const [kpiData, setKpiData] = useState<KPISummary>(MOCK_KPI_DATA['30d']);
  const [revenueChartData, setRevenueChartData] = useState<RevenueDataPoint[]>(MOCK_REVENUE_CHART_DATA['30d']);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [postmanEvents, setPostmanEvents] = useState<PostmanSyncEvent[]>(MOCK_POSTMAN_EVENTS);

  // Connection health states
  const [connectionState, setConnectionState] = useState<ApiConnectionState>({
    supabaseStatus: 'connected',
    postmanStatus: 'mock',
    lastChecked: 'Just now',
    message: 'Initializing services...'
  });

  const loadData = useCallback(async () => {
    setIsRefreshing(true);

    try {
      const supabaseResult = await fetchSalesDashboardData();
      setKpiData(supabaseResult.kpi || MOCK_KPI_DATA['30d']);
      setRevenueChartData(supabaseResult.chart || []);
      setTransactions(MOCK_TRANSACTIONS);

      const postmanResult = await fetchPostmanSyncFeed();
      setPostmanEvents(postmanResult.events);

      setConnectionState({
        supabaseStatus: supabaseResult.connectionStatus,
        postmanStatus: postmanResult.status,
        lastChecked: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        message: `${supabaseResult.message} | ${postmanResult.message}`
      });
    } catch (err) {
      console.error('Data refresh error:', err);
    } finally {
      setIsRefreshing(false);
    }
  }, [dateRange]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenCustomerAdmin = (customerName?: string) => {
    if (customerName) {
      const match = MOCK_CUSTOMERS.find(c => c.name.toLowerCase() === customerName.toLowerCase());
      setSelectedAdminCustomer(match || null);
    } else {
      setSelectedAdminCustomer(null);
    }
    setIsCustomerAdminOpen(true);
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col font-sans text-luminous">
      
      {/* Top Navigation Bar (replaces Sidebar & Header) */}
      <TopNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dateRange={dateRange}
        setDateRange={setDateRange}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        connectionState={connectionState}
        onRefresh={loadData}
        isRefreshing={isRefreshing}
        onOpenCustomerAdmin={() => handleOpenCustomerAdmin()}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full mt-6 mb-8">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
          
          {/* Main Dashboard View */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-luminous tracking-tight">
                    Sales Overview
                  </h1>
                  <p className="text-xs sm:text-sm text-muted font-medium mt-1">
                    Consolidated metrics from Supabase DB & Postman API feed
                  </p>
                </div>
              </div>

              <DashboardOverview
                kpi={kpiData}
                revenueData={revenueChartData}
                transactions={transactions}
                searchQuery={searchQuery}
                onOpenCustomerAdmin={(name) => handleOpenCustomerAdmin(name)}
              />
            </div>
          )}

          {/* Sales Feed View */}
          {activeTab === 'sales' && (
            <div className="animate-fade-in">
              <SalesView searchQuery={searchQuery} />
            </div>
          )}

          {/* Analytics View */}
          {activeTab === 'analytics' && (
            <div className="animate-fade-in">
              <AnalyticsView />
            </div>
          )}

          {/* Customers View */}
          {activeTab === 'customers' && (
            <div className="animate-fade-in">
              <CustomersView 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery}
                onOpenAdminWindow={(name) => handleOpenCustomerAdmin(name)}
              />
            </div>
          )}

          {/* Settings View */}
          {activeTab === 'settings' && (
            <div className="animate-fade-in">
              <SettingsView
                connectionState={connectionState}
                onRefresh={loadData}
                isRefreshing={isRefreshing}
              />
            </div>
          )}

        </div>
      </main>

      {/* Footer (API Status) */}
      <Footer 
        connectionState={connectionState} 
        onOpenCustomerAdmin={() => handleOpenCustomerAdmin()} 
      />

      {/* Customer Details Admin Modal Window */}
      <CustomerAdminModal
        isOpen={isCustomerAdminOpen}
        onClose={() => setIsCustomerAdminOpen(false)}
        initialCustomer={selectedAdminCustomer}
        initialQuery={searchQuery}
      />

    </div>
  );
}
