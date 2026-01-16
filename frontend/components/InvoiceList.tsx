
"use client";

import { useEffect, useState } from 'react';

export default function InvoiceList({ invoices }: { invoices: any[] }) {
    // Basic date formatting safely
    const formatDate = (dateStr: string) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (invoices.length === 0) {
        return (
            <div className="text-center py-16 bg-slate-900/50 rounded-xl border-2 border-dashed border-slate-800">
                <div className="w-12 h-12 bg-slate-800 rounded-full mx-auto flex items-center justify-center mb-3">
                    <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                    </svg>
                </div>
                <p className="text-slate-400 font-medium">No invoices found</p>
                <p className="text-xs text-slate-600 mt-1">Processed documents will appear here</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-lg">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-900/50 uppercase font-semibold text-xs tracking-wider border-b border-slate-700">
                        <tr>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Order #</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                        {invoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-slate-700/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border
                      ${inv.status === 'Verified'
                                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}
                    `}>
                                        {inv.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-200 font-medium">{inv.order_number}</td>
                                <td className="px-6 py-4 text-slate-400">{inv.customer_name}</td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">{formatDate(inv.order_date)}</td>
                                <td className="px-6 py-4 text-right text-white font-mono font-medium group-hover:text-indigo-400 transition-colors">
                                    ${Number(inv.total_amount).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
