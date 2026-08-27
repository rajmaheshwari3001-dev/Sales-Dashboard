'use client';

import React, { useState, useMemo } from 'react';
import { 
  ArrowUpDown, 
  Download, 
  CreditCard, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Transaction } from '@/lib/types';

interface TransactionsTableProps {
  transactions: Transaction[];
  searchQuery: string;
  onOpenCustomerAdmin?: (customerName?: string) => void;
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ 
  transactions, 
  searchQuery,
  onOpenCustomerAdmin
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<'amount' | 'date'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const filtered = transactions.filter((t) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (t.id ?? '').toLowerCase().includes(q) ||
      (t.customer ?? '').toLowerCase().includes(q) ||
      (t.email ?? '').toLowerCase().includes(q) ||
      (t.paymentMethod ?? '').toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortField === 'amount') {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    } else {
      return sortOrder === 'asc' 
        ? new Date(a.date).getTime() - new Date(b.date).getTime() 
        : new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const totalPages = Math.ceil(sorted.length / itemsPerPage) || 1;
  const paginated = sorted.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSort = (field: 'amount' | 'date') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'Paid':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-soft text-emerald-light border border-emerald/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald" /> Paid
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-soft text-amber-light border border-amber/20">
            <span className="w-1.5 h-1.5 rounded-full animate-ping bg-amber" /> Pending
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-accent-soft text-accent-light border border-accent/20">
            <span className="w-1.5 h-1.5 rounded-full animate-ping bg-accent" /> Processing
          </span>
        );
      case 'Refunded':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-soft text-rose-light border border-rose/20">
            <span className="w-1.5 h-1.5 rounded-full bg-rose" /> Refunded
          </span>
        );
      default:
        return null;
    }
  };

  const handleExportCSV = () => {
    if (sorted.length === 0) return;
    const headers = ['Order ID', 'Customer', 'Email', 'Date', 'Amount', 'Payment Method', 'Status'];
    const csvContent = [
      headers.join(','),
      ...sorted.map(t => 
        `${t.id},"${t.customer}",${t.email},"${t.date}",${t.amount},${t.paymentMethod},${t.status}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `transactions_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="surface-card rounded-2xl p-5">
      
      {/* Table Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-surface-border">
        <div>
          <h3 className="text-lg font-bold text-luminous tracking-tight">Recent Transactions</h3>
          <p className="text-xs text-muted">Showing real-time sales feed and order status breakdown</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Status Dropdown Filter */}
          <div className="flex items-center gap-2 surface-input px-3 py-1.5 rounded-lg text-xs font-semibold">
            <Filter className="w-3.5 h-3.5 text-dim" />
            <select 
              value={statusFilter} 
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-transparent text-luminous focus:outline-none cursor-pointer font-bold"
            >
              <option value="All" className="bg-dark-100">All Statuses</option>
              <option value="Paid" className="bg-dark-100">Paid</option>
              <option value="Pending" className="bg-dark-100">Pending</option>
              <option value="Processing" className="bg-dark-100">Processing</option>
              <option value="Refunded" className="bg-dark-100">Refunded</option>
            </select>
          </div>

          {/* Export Button */}
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-elevated text-xs font-bold text-muted hover:text-luminous transition-all"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[11px] font-bold uppercase tracking-wider text-muted border-b border-surface-border pb-3">
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4 cursor-pointer hover:text-luminous transition-colors" onClick={() => toggleSort('date')}>
                <div className="flex items-center gap-1">
                  Date & Time <ArrowUpDown className="w-3 h-3 text-dim" />
                </div>
              </th>
              <th className="py-3 px-4">Payment Method</th>
              <th className="py-3 px-4 cursor-pointer hover:text-luminous transition-colors text-right" onClick={() => toggleSort('amount')}>
                <div className="flex items-center justify-end gap-1">
                  Amount <ArrowUpDown className="w-3 h-3 text-dim" />
                </div>
              </th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border text-sm">
            {paginated.length > 0 ? (
              paginated.map((t) => (
                <tr key={t.id} className="hover:bg-surface-hover transition-colors group">
                  
                  {/* Order ID */}
                  <td className="py-3.5 px-4 font-bold text-accent-light group-hover:underline cursor-pointer">
                    {t.id}
                  </td>

                  {/* Customer Info */}
                  <td 
                    className="py-3.5 px-4 cursor-pointer group/cust hover:opacity-80"
                    onClick={() => onOpenCustomerAdmin && onOpenCustomerAdmin(t.customer)}
                    title="Click to inspect in Customer Admin Window"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent-soft text-accent-light flex items-center justify-center font-bold text-xs border border-accent/20">
                        {t.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-luminous leading-tight group-hover/cust:text-accent-light transition-colors">{t.customer}</p>
                        <p className="text-xs text-muted">{t.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-xs font-medium text-muted">
                    {t.date}
                  </td>

                  {/* Payment Method */}
                  <td className="py-3.5 px-4 text-xs text-muted">
                    <div className="flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-dim" />
                      <span>{t.paymentMethod}</span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-4 font-extrabold text-luminous text-right tabular-nums">
                    ${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4 text-center">
                    {getStatusBadge(t.status)}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button 
                      onClick={() => alert(`Order details for ${t.id}`)}
                      className="p-1.5 rounded-lg hover:bg-accent-soft text-dim hover:text-accent-light transition-all"
                      title="View Details"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-muted text-sm">
                  No transaction records matching filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between pt-4 mt-2 border-t border-surface-border text-xs text-muted">
        <div>
          Showing {paginated.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, sorted.length)} of {sorted.length} entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg surface-elevated text-muted hover:text-luminous disabled:opacity-40 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="font-semibold text-luminous">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg surface-elevated text-muted hover:text-luminous disabled:opacity-40 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
