'use client';

import React, { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import {
  LayoutDashboard,
  TrendingUp,
  BarChart3,
  Users,
  Settings,
  Search,
  RefreshCw,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { ActiveTab, DateRange, ApiConnectionState } from '@/lib/types';

interface TopNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  connectionState: ApiConnectionState;
  onRefresh: () => void;
  isRefreshing: boolean;
  onOpenCustomerAdmin?: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'sales', label: 'Sales', icon: TrendingUp },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  setActiveTab,
  dateRange,
  setDateRange,
  searchQuery,
  setSearchQuery,
  connectionState,
  onRefresh,
  isRefreshing,
  onOpenCustomerAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-dark/90 backdrop-blur-xl border-b border-surface-border">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
        {/* Primary row */}
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-rose flex items-center justify-center text-white shadow-glow-violet">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-sm text-luminous leading-tight tracking-tight">Sales Dashboard</h1>
              <p className="text-[10px] text-muted font-medium">by Raj Maheshwari</p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-dark-100 p-1 rounded-xl border border-surface-border">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-200
                    ${isActive
                      ? 'bg-gradient-to-r from-accent to-rose-dark text-white shadow-glow-violet'
                      : 'text-muted hover:text-luminous hover:bg-surface-hover'
                    }
                  `}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            {/* Search */}
            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-dim" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className={`
                  w-48 lg:w-56 surface-input pl-9 pr-3 py-2 text-xs rounded-lg
                  ${searchQuery ? 'border-accent/50 shadow-glow-violet' : ''}
                `}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-accent-light hover:text-accent bg-accent-soft px-1.5 py-0.5 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Connection badges */}
            <div className="hidden xl:flex items-center gap-1.5">
              <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border ${
                connectionState.supabaseStatus === 'connected'
                  ? 'bg-emerald-soft border-emerald/20 text-emerald-light'
                  : 'bg-warn-soft border-warn/20 text-amber-light'
              }`}>
                {connectionState.supabaseStatus === 'connected' ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald" />
                ) : (
                  <AlertCircle className="w-3 h-3 text-amber" />
                )}
                <span>Supabase</span>
              </div>

              <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border ${
                connectionState.postmanStatus === 'connected'
                  ? 'bg-emerald-soft border-emerald/20 text-emerald-light'
                  : 'bg-dark-100 border-surface-border text-muted'
              }`}>
                <Clock className="w-3 h-3" />
                <span>Postman</span>
              </div>
            </div>

            {/* Date Filter Pills */}
            <div className="hidden sm:flex items-center bg-dark-100 p-0.5 rounded-lg border border-surface-border">
              <Calendar className="w-3.5 h-3.5 text-dim ml-2 mr-1" />
              {(['7d', '30d', 'ytd'] as DateRange[]).map((range) => {
                const label = range === '7d' ? '7D' : range === '30d' ? '30D' : 'YTD';
                const isActive = dateRange === range;
                return (
                  <button
                    key={range}
                    onClick={() => setDateRange(range)}
                    className={`
                      px-2.5 py-1.5 rounded-md text-[10px] font-bold transition-all duration-150
                      ${isActive
                        ? 'bg-accent text-white shadow-glow-violet'
                        : 'text-muted hover:text-luminous hover:bg-surface-hover'
                      }
                    `}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Refresh */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-lg surface-card text-muted hover:text-accent-light hover:shadow-glow-violet transition-all disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-accent-light' : ''}`} />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User avatar */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-rose flex items-center justify-center text-white text-[10px] font-bold shadow-glow-violet cursor-pointer">
              RM
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg surface-card text-muted hover:text-luminous transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Search (below primary row) */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-dim" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search everything..."
              className={`w-full surface-input pl-9 pr-3 py-2 text-xs rounded-lg ${searchQuery ? 'border-accent/50' : ''}`}
            />
          </div>
        </div>
      </div>

      {/* Mobile dropdown nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-border bg-dark-100 animate-slide-down">
          <div className="max-w-[1400px] mx-auto px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all
                    ${isActive
                      ? 'bg-gradient-to-r from-accent to-rose-dark text-white shadow-glow-violet'
                      : 'text-muted hover:text-luminous hover:bg-surface-hover'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                  )}
                </button>
              );
            })}

            {/* Mobile date filters */}
            <div className="flex items-center gap-2 pt-2 mt-2 border-t border-surface-border">
              <span className="text-[10px] text-muted font-semibold">Range:</span>
              {(['7d', '30d', 'ytd'] as DateRange[]).map((range) => {
                const label = range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : 'YTD';
                const isActive = dateRange === range;
                return (
                  <button
                    key={range}
                    onClick={() => setDateRange(range)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isActive ? 'bg-accent text-white' : 'text-muted bg-dark-200 hover:text-luminous'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Mobile admin launcher */}
            {onOpenCustomerAdmin && (
              <button
                onClick={() => {
                  onOpenCustomerAdmin();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-accent to-rose text-white hover:brightness-110 transition-all shadow-glow-violet"
              >
                <Users className="w-4 h-4" />
                <span>Admin Window</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
