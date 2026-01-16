
"use client";

import React from 'react';

interface InvoiceData {
    order_number: string;
    order_date: string;
    customer_name: string;
    total_amount: number;
    line_items: any[];
}

interface InvoiceFormProps {
    data: InvoiceData;
    onChange: (data: InvoiceData) => void;
    onSave: () => void;
    onCancel: () => void;
    isSaving: boolean;
}

export default function InvoiceForm({ data, onChange, onSave, onCancel, isSaving }: InvoiceFormProps) {

    const updateField = (field: string, value: any) => {
        onChange({ ...data, [field]: value });
    };

    const updateLineItem = (index: number, field: string, value: any) => {
        const newItems = [...data.line_items];
        newItems[index] = { ...newItems[index], [field]: value };

        // Auto calc line total
        if (field === 'quantity' || field === 'unit_price') {
            const qty = field === 'quantity' ? parseFloat(value) || 0 : newItems[index].quantity;
            const price = field === 'unit_price' ? parseFloat(value) || 0 : newItems[index].unit_price;
            newItems[index].line_total = (qty * price).toFixed(2);
        }

        // Auto calc total amount
        const newTotal = newItems.reduce((sum, item) => sum + (parseFloat(item.line_total) || 0), 0);

        onChange({ ...data, line_items: newItems, total_amount: parseFloat(newTotal.toFixed(2)) });
    };

    return (
        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    Extracted Data
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                    >
                        Discard
                    </button>
                    <button
                        onClick={onSave}
                        disabled={isSaving}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isSaving ? 'Saving...' : 'Confirm & Save'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Order #</label>
                    <input
                        type="text"
                        value={data.order_number || ''}
                        onChange={(e) => updateField('order_number', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Date</label>
                    <input
                        type="text"
                        value={data.order_date || ''}
                        onChange={(e) => updateField('order_date', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Customer</label>
                    <input
                        type="text"
                        value={data.customer_name || ''}
                        onChange={(e) => updateField('customer_name', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">Line Items</h3>
            <div className="space-y-3 mb-6">
                {data.line_items.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-3 p-3 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-all">
                        <div className="col-span-5">
                            <input
                                placeholder="Product"
                                value={item.product_name}
                                onChange={(e) => updateLineItem(idx, 'product_name', e.target.value)}
                                className="w-full bg-transparent text-sm text-gray-200 border-none p-0 focus:ring-0 placeholder-gray-600"
                            />
                        </div>
                        <div className="col-span-2">
                            <input
                                type="number"
                                placeholder="Qty"
                                value={item.quantity}
                                onChange={(e) => updateLineItem(idx, 'quantity', e.target.value)}
                                className="w-full bg-transparent text-sm text-gray-200 border-none p-0 focus:ring-0 text-right"
                            />
                        </div>
                        <div className="col-span-2">
                            <input
                                type="number"
                                placeholder="Price"
                                value={item.unit_price}
                                onChange={(e) => updateLineItem(idx, 'unit_price', e.target.value)}
                                className="w-full bg-transparent text-sm text-gray-200 border-none p-0 focus:ring-0 text-right"
                            />
                        </div>
                        <div className="col-span-3 text-right text-sm text-gray-400 font-mono">
                            ${item.line_total}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-700">
                <div className="text-right">
                    <p className="text-sm text-gray-400 mb-1">Total Amount</p>
                    <p className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                        ${data.total_amount}
                    </p>
                </div>
            </div>
        </div>
    );
}
