import React, { useState, useEffect } from 'react';
import { MOCK_CUSTOMERS } from '@/lib/mockData';
import { Users, Mail, Building, Plus, Search, Star, ExternalLink, ShieldCheck } from 'lucide-react';
import { CustomerRecord } from '@/lib/types';

interface CustomersViewProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onOpenAdminWindow?: (customerName?: string) => void;
}

export const CustomersView: React.FC<CustomersViewProps> = ({
  searchQuery = '',
  setSearchQuery,
  onOpenAdminWindow
}) => {
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const activeQuery = setSearchQuery ? searchQuery : localQuery;

  const handleQueryChange = (val: string) => {
    setLocalQuery(val);
    if (setSearchQuery) {
      setSearchQuery(val);
    }
  };

  const filtered = MOCK_CUSTOMERS.filter(c => 
    c.name.toLowerCase().includes(activeQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(activeQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(activeQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(activeQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 surface-card p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-luminous tracking-tight flex items-center gap-2">
              <Users className="w-5 h-5 text-accent-light" /> Customer Directory & Accounts
            </h2>
            <span className="bg-emerald-soft text-emerald-light text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald/20">
              {MOCK_CUSTOMERS.length} Total Accounts
            </span>
          </div>
          <p className="text-xs text-muted mt-0.5">Manage client accounts, enterprise contacts, order history, and lifetime value</p>
        </div>

        <div className="flex items-center gap-3">
          {onOpenAdminWindow && (
            <button 
              onClick={() => onOpenAdminWindow()}
              className="flex items-center gap-2 bg-gradient-aurora text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-glow-violet hover:brightness-110 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" /> Customer Admin Window
            </button>
          )}

          <button 
            onClick={() => alert('Add customer modal triggered...')}
            className="flex items-center gap-1.5 surface-elevated text-muted hover:text-luminous text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all"
          >
            <Plus className="w-4 h-4 text-accent-light" /> Add Customer
          </button>
        </div>
      </div>

      {/* Customer Directory Table Container */}
      <div className="surface-card rounded-2xl p-5">
        <div className="mb-5 max-w-md relative">
          <Search className="w-4 h-4 text-dim absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={activeQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search customers by name, company, or email..."
            className="w-full pl-9 pr-4 py-2 surface-input rounded-xl text-xs"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[11px] font-bold uppercase tracking-wider text-muted border-b border-surface-border pb-3">
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Total Spent</th>
                <th className="py-3 px-4 text-center">Orders</th>
                <th className="py-3 px-4 text-center">Segment</th>
                <th className="py-3 px-4 text-right">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border text-sm">
              {filtered.length > 0 ? (
                filtered.map((c) => (
                  <tr 
                    key={c.id} 
                    className="hover:bg-surface-hover transition-colors cursor-pointer group"
                    onClick={() => onOpenAdminWindow && onOpenAdminWindow(c.name)}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent-light flex items-center justify-center font-bold text-xs border border-accent/20">
                          {c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-luminous group-hover:text-accent-light transition-colors">{c.name}</p>
                          <p className="text-xs text-muted flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {c.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs font-semibold text-muted">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-dim" />
                        <span>{c.company}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-black text-luminous tabular-nums">
                      ${c.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>

                    <td className="py-3.5 px-4 text-center font-bold text-muted text-xs">
                      {c.ordersCount} orders
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {c.status === 'VIP' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-soft text-amber-light border border-amber/20">
                          <Star className="w-3 h-3 fill-amber-light" /> VIP Client
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-soft text-emerald-light border border-emerald/20">
                          Active
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onOpenAdminWindow) onOpenAdminWindow(c.name);
                        }}
                        className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-bold text-accent-light hover:text-accent transition-all flex items-center gap-1.5 ml-auto"
                        title="Open Customer Details in Admin Window"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted text-sm">
                    No customer records matching query &quot;{activeQuery}&quot;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
