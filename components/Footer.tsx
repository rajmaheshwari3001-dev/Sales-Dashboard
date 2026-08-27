'use client';

import React from 'react';
import { Database, Radio, Users, Zap } from 'lucide-react';
import { ApiConnectionState } from '@/lib/types';

interface FooterProps {
  connectionState: ApiConnectionState;
  onOpenCustomerAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  connectionState,
  onOpenCustomerAdmin,
}) => {
  return (
    <footer className="border-t border-surface-border bg-dark-100/60 backdrop-blur-sm mt-8">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: API Status Indicators */}
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-accent-light" />
              <span className="text-xs font-semibold text-muted">Supabase</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                connectionState.supabaseStatus === 'connected'
                  ? 'bg-emerald-soft text-emerald-light'
                  : 'bg-warn-soft text-amber-light'
              }`}>
                {connectionState.supabaseStatus === 'connected' ? 'Connected' : 'Fallback'}
              </span>
            </div>

            <div className="w-px h-4 bg-surface-border hidden sm:block" />

            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-emerald" />
              <span className="text-xs font-semibold text-muted">Postman API</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                connectionState.postmanStatus === 'connected'
                  ? 'bg-emerald-soft text-emerald-light'
                  : 'bg-dark-200 text-muted'
              }`}>
                {connectionState.postmanStatus === 'connected' ? 'Live' : 'Mock'}
              </span>
            </div>

            <div className="w-px h-4 bg-surface-border hidden sm:block" />

            <span className="text-[10px] text-dim flex items-center gap-1">
              <Zap className="w-3 h-3" /> Last checked: {connectionState.lastChecked}
            </span>
          </div>

          {/* Right: Admin info + launcher */}
          <div className="flex items-center gap-4">
            {onOpenCustomerAdmin && (
              <button
                onClick={onOpenCustomerAdmin}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-accent to-rose text-white text-[10px] font-bold shadow-glow-violet hover:brightness-110 transition-all"
              >
                <Users className="w-3 h-3" />
                <span>Admin Window</span>
              </button>
            )}

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-rose flex items-center justify-center font-bold text-white text-[10px]">
                RM
              </div>
              <div className="text-xs">
                <p className="font-bold text-luminous leading-tight">Sales Operations</p>
                <p className="text-dim text-[10px]">admin@dashboard.io</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
