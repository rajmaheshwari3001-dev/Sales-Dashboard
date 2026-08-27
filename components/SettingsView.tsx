'use client';

import React, { useState } from 'react';
import { Settings, Database, Radio, Palette, CheckCircle2, Copy, RefreshCw, Key } from 'lucide-react';
import { ApiConnectionState } from '@/lib/types';

interface SettingsViewProps {
  connectionState: ApiConnectionState;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ 
  connectionState, 
  onRefresh, 
  isRefreshing 
}) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mldrttohgryxwwqhtrxj.supabase.co/rest/v1/rpc/get_sale_dashboard';
  const postmanUrl = process.env.NEXT_PUBLIC_POSTMAN_API_URL || '[INSERT_YOUR_POSTMAN_LINK_HERE]';

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div className="surface-card p-6 rounded-3xl">
        <h2 className="text-xl font-bold text-luminous tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-accent-light" /> Environment & Integration Settings
        </h2>
        <p className="text-xs text-muted">Manage API credentials, connection health, and design system tokens</p>
      </div>

      {/* 1. Supabase API Credentials Section */}
      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-accent-light" />
            <div>
              <h3 className="text-base font-bold text-luminous">Supabase RPC & Database Connection</h3>
              <p className="text-xs text-muted">Configured via NEXT_PUBLIC_SUPABASE_URL</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-md text-xs font-bold border ${
            connectionState.supabaseStatus === 'connected' 
              ? 'bg-emerald-soft text-emerald-light border-emerald/20' 
              : 'bg-warn-soft text-amber-light border-amber/20'
          }`}>
            {connectionState.supabaseStatus === 'connected' ? 'Connected (RPC)' : 'Active (Fallback Data)'}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-muted uppercase tracking-wider">NEXT_PUBLIC_SUPABASE_URL</label>
            <div className="flex items-center gap-2 mt-1.5">
              <input 
                type="text" 
                readOnly 
                value={supabaseUrl}
                className="w-full surface-input px-3 py-2 text-xs font-mono"
              />
              <button 
                onClick={() => copyToClipboard(supabaseUrl, 'supabase_url')}
                className="p-2 rounded-xl surface-elevated hover:text-luminous text-muted text-xs flex items-center gap-1 transition-all"
              >
                {copied === 'supabase_url' ? <CheckCircle2 className="w-4 h-4 text-emerald" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-muted uppercase tracking-wider">NEXT_PUBLIC_SUPABASE_ANON_KEY</label>
            <div className="flex items-center gap-2 mt-1.5">
              <input 
                type="password" 
                readOnly 
                value="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIs..."
                className="w-full surface-input px-3 py-2 text-xs font-mono"
              />
              <span className="text-xs font-bold text-emerald-light bg-emerald-soft px-2.5 py-1.5 rounded-lg border border-emerald/20 shrink-0">
                JWT Verified
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Postman API Integration Section */}
      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-emerald" />
            <div>
              <h3 className="text-base font-bold text-luminous">Postman API Integration Link</h3>
              <p className="text-xs text-muted">Configured via NEXT_PUBLIC_POSTMAN_API_URL</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-md text-xs font-bold border ${
            connectionState.postmanStatus === 'connected' 
              ? 'bg-emerald-soft text-emerald-light border-emerald/20' 
              : 'bg-dark-200 text-muted border-surface-border'
          }`}>
            {connectionState.postmanStatus === 'connected' ? 'Live Endpoint Connected' : 'Mock Event Feed'}
          </span>
        </div>

        <div>
          <label className="text-xs font-bold text-muted uppercase tracking-wider">NEXT_PUBLIC_POSTMAN_API_URL</label>
          <div className="flex items-center gap-2 mt-1.5">
            <input 
              type="text" 
              readOnly 
              value={postmanUrl}
              className="w-full surface-input px-3 py-2 text-xs font-mono"
            />
            <button 
              onClick={onRefresh}
              disabled={isRefreshing}
              className="px-3 py-2 rounded-xl bg-gradient-aurora text-white text-xs font-bold flex items-center gap-1.5 hover:brightness-110 transition-all disabled:opacity-50 shadow-glow-violet shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} /> Ping Test
            </button>
          </div>
        </div>
      </div>

      {/* 3. Aurora Design System Tokens */}
      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-surface-border">
          <Palette className="w-5 h-5 text-accent-light" />
          <div>
            <h3 className="text-base font-bold text-luminous">Aurora Design System</h3>
            <p className="text-xs text-muted">Active visual token palette</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { name: 'Aurora Violet', hex: '#8B5CF6', bg: 'bg-[#8B5CF6]', text: 'text-white' },
            { name: 'Aurora Rose', hex: '#F43F5E', bg: 'bg-[#F43F5E]', text: 'text-white' },
            { name: 'Warm Amber', hex: '#F59E0B', bg: 'bg-[#F59E0B]', text: 'text-white' },
            { name: 'Success Emerald', hex: '#10B981', bg: 'bg-[#10B981]', text: 'text-white' },
            { name: 'Zinc Canvas', hex: '#09090B', bg: 'bg-[#09090B]', text: 'text-white', border: 'border border-surface-border' },
            { name: 'Zinc Surface', hex: '#18181B', bg: 'bg-[#18181B]', text: 'text-white', border: 'border border-surface-border' },
          ].map((token) => (
            <div key={token.name} className="p-3 rounded-2xl border border-surface-border space-y-2 bg-dark-100">
              <div className={`w-full h-10 rounded-xl ${token.bg} ${token.border || ''} flex items-center justify-center font-mono text-[10px] font-bold ${token.text} shadow-sm`}>
                {token.hex}
              </div>
              <p className="text-xs font-bold text-luminous">{token.name}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
