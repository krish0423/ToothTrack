import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, FileText, Download, Filter, MoreHorizontal, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import InvoiceModal from '../components/InvoiceModal';
import { apiClient } from '../utils/apiClient';

const Invoices = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchInvoices = async () => {
        try {
            const data = await apiClient.get('/invoices');
            setInvoices(data);
        } catch (error) {
            console.error('Failed to fetch invoices:', error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchInvoices();
    }, []);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Paid': return 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-500 border-emerald-200 dark:border-emerald-500/20';
            case 'Pending': return 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-500 border-blue-200 dark:border-blue-500/20';
            case 'Overdue': return 'bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-500 border-red-200 dark:border-red-500/20';
            default: return 'bg-slate-100 dark:bg-gray-500/10 text-slate-600 dark:text-gray-500 border-slate-200 dark:border-gray-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Paid': return <CheckCircle2 className="w-3.5 h-3.5" />;
            case 'Pending': return <Clock className="w-3.5 h-3.5" />;
            case 'Overdue': return <AlertCircle className="w-3.5 h-3.5" />;
            default: return null;
        }
    };

    const handleSaveInvoice = async (data) => {
        try {
            await apiClient.post('/invoices', data);
            fetchInvoices();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to generate invoice:', error);
        }
    };

    const filteredInvoices = invoices.filter(inv =>
        inv.patient?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.patient?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv._id.includes(searchTerm)
    );

    return (
        <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white/90">Invoicing & Billing</h1>
                    <p className="text-slate-500 dark:text-gray-400 mt-1">Track payments, generate invoices and manage clinical billing.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                    Generate Invoice
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Revenue', value: '$12,450', change: '+12.5%', icon: CheckCircle2, color: 'text-emerald-500' },
                    { label: 'Pending Collections', value: '$3,120', change: '8 invoices', icon: Clock, color: 'text-blue-500' },
                    { label: 'Overdue Amount', value: '$840', change: '3 invoices', icon: AlertCircle, color: 'text-red-500' },
                ].map((stat, i) => (
                    <div key={i} className="glass rounded-3xl p-6 border border-slate-200 dark:border-white/5 relative overflow-hidden group">
                        <div className={`absolute top-0 right-0 w-32 h-32 opacity-[0.03] dark:opacity-5 rounded-full -mr-16 -mt-16 bg-current ${stat.color}`} />
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-sm font-medium text-slate-500 dark:text-gray-500 mb-1">{stat.label}</p>
                        <div className="flex items-end gap-3">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white/90">{stat.value}</h3>
                            <span className={`text-xs font-bold mb-1 ${stat.color}`}>{stat.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search invoices by patient name or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-slate-900 dark:text-white"
                    />
                </div>
                <button className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3.5 rounded-2xl text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all">
                    <Filter className="w-5 h-5" />
                </button>
            </div>

            <div className="glass rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02]">
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Invoice / Patient</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Issue Date</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Amount</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filteredInvoices.map((invoice, index) => (
                                    <motion.tr
                                        key={invoice._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="group border-b border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/[0.01] transition-colors"
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
                                                    <FileText className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white/90">INV-{invoice._id.padStart(4, '0').substr(-6).toUpperCase()}</p>
                                                    <p className="text-xs text-slate-500 dark:text-gray-500 font-medium">{invoice.patient?.firstName} {invoice.patient?.lastName}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-sm font-medium text-slate-500 dark:text-gray-400">{new Date(invoice.date).toLocaleDateString()}</p>
                                            <p className="text-[10px] text-slate-400 dark:text-gray-600 font-bold uppercase tracking-tighter mt-0.5">
                                                Due: {invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'N/A'}
                                            </p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-lg font-black text-slate-900 dark:text-white/90">${invoice.total.toFixed(2)}</p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(invoice.status)}`}>
                                                {getStatusIcon(invoice.status)}
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-all">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-all">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            <InvoiceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveInvoice}
            />
        </div>
    );
};

export default Invoices;
