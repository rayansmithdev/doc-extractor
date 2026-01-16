
"use client";

import { useState, useEffect } from 'react';
import UploadArea from '@/components/UploadArea';
import InvoiceForm from '@/components/InvoiceForm';
import InvoiceList from '@/components/InvoiceList';
import { uploadInvoice, saveInvoice, getInvoices } from '@/lib/api';

export default function Home() {
    const [invoices, setInvoices] = useState([]);
    const [currentExtraction, setCurrentExtraction] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [currentFile, setCurrentFile] = useState<File | null>(null);

    const fetchData = async () => {
        try {
            const data = await getInvoices();
            setInvoices(data);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        document.title = "AI Document Extractor";
        fetchData();
    }, []);

    const handleUpload = async (file: File) => {
        setIsProcessing(true);
        setCurrentFile(file);
        try {
            const res = await uploadInvoice(file);
            setTimeout(() => {
                setCurrentExtraction(res.data);
                setIsProcessing(false);
            }, 800);
        } catch (e) {
            console.error(e);
            alert("Failed to process document");
            setIsProcessing(false);
            setCurrentFile(null);
        }
    };

    const handleSave = async (data: any) => {
        setIsProcessing(true);
        try {
            await saveInvoice(data);
            await fetchData();
            setCurrentExtraction(null);
            setCurrentFile(null);
        } catch (e) {
            alert('Failed to save');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Header */}
                <header className="mb-10 border-b border-slate-800 pb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2 flex items-center gap-3">
                            <span className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </span>
                            AI Document Extractor
                        </h1>
                        <p className="text-slate-400 text-sm max-w-2xl">
                            Upload your invoices to automatically extract, edit, and archive data with enterprise-grade accuracy.
                        </p>
                    </div>
                </header>

                {/* Main Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">

                    {/* Left Panel: Upload */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <section className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 shadow-sm">
                            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-[10px]">1</span>
                                Upload Document
                            </h3>
                            <UploadArea onFileSelect={handleUpload} isProcessing={isProcessing} />
                        </section>

                        {currentFile && (
                            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Preview</h3>
                                <div className="aspect-[3/4] bg-slate-900 rounded-lg border-2 border-dashed border-slate-700 relative flex flex-col items-center justify-center text-slate-500 gap-2">
                                    <svg className="w-12 h-12 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p className="text-sm font-medium">{currentFile.name}</p>
                                    <p className="text-xs opacity-70">{(currentFile.size / 1024).toFixed(1)} KB</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Panel: Extraction Results */}
                    <div className="lg:col-span-7 flex flex-col">
                        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 shadow-sm h-full flex flex-col">
                            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-[10px]">2</span>
                                Review & Confirm
                            </h3>

                            <div className="flex-1 min-h-[500px]">
                                {currentExtraction ? (
                                    <InvoiceForm
                                        data={currentExtraction}
                                        onChange={setCurrentExtraction}
                                        onSave={() => handleSave(currentExtraction)}
                                        onCancel={() => { setCurrentExtraction(null); setCurrentFile(null); }}
                                        isSaving={isProcessing}
                                    />
                                ) : (
                                    <div className="h-full rounded-xl border-2 border-dashed border-slate-700/50 flex flex-col items-center justify-center text-slate-500 bg-slate-900/50 gap-4">
                                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
                                            <svg className="w-8 h-8 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-medium">Waiting for document...</p>
                                            <p className="text-xs text-slate-600 mt-1">Upload a file to begin extraction</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Database View */}
                <section className="bg-slate-800/30 rounded-2xl p-8 border border-slate-800">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
                            Recent Processed Invoices
                        </h3>
                        <div className="px-4 py-1 bg-slate-800 rounded-full text-xs font-medium text-slate-400 border border-slate-700">
                            {invoices.length} Records Found
                        </div>
                    </div>
                    <InvoiceList invoices={invoices} />
                </section>
            </div>
        </div>
    );
}
