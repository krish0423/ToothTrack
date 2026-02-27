import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, BadgeDollarSign, Activity, ArrowUpRight } from 'lucide-react';
import { apiClient } from '../utils/apiClient';

const StatCard = ({ title, value, icon: Icon, change, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="glass rounded-3xl p-6 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-all group"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 ${color}`}>
                <Icon className="w-6 h-6" />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full bg-slate-100 dark:bg-white/5 ${change.startsWith('+') ? 'text-emerald-600 dark:text-emerald-500' : 'text-slate-600 dark:text-slate-500'}`}>
                {change}
            </span>
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500 dark:text-gray-500 mb-1">{title}</p>
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white/90">{value}</h3>
        </div>
    </motion.div>
);

const AnalyticsChart = ({ title, type }) => (
    <div className="glass rounded-[32px] p-8 border border-slate-200 dark:border-white/5 flex flex-col h-[300px]">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white/90">{title}</h3>
            <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
            </div>
        </div>
        <div className="flex-1 flex items-end gap-2 px-2 pb-2">
            {[40, 70, 45, 90, 65, 80, 55, 85, 40, 95].map((h, i) => (
                <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
                    className={`flex-1 rounded-t-lg bg-gradient-to-t ${i % 2 === 0 ? 'from-blue-500/20 to-blue-500' : 'from-indigo-500/20 to-indigo-500'
                        } relative group`}
                >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 dark:bg-white text-white dark:text-black text-[9px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {h}%
                    </div>
                </motion.div>
            ))}
        </div>
        <div className="flex justify-between mt-4 px-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map(m => (
                <span key={m} className="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">{m}</span>
            ))}
        </div>
    </div>
);

const Dashboard = () => {
    const [metrics, setMetrics] = useState({
        patients: 0,
        consultations: 0,
        revenue: 0,
        pending: 0,
        recent: []
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [patients, appointments, invoices] = await Promise.all([
                    apiClient.get('/patients'),
                    apiClient.get('/appointments'),
                    apiClient.get('/invoices')
                ]);

                // Calculate total revenue
                const totalRevenue = invoices
                    .filter(i => i.status === 'Paid')
                    .reduce((sum, i) => sum + i.total, 0);

                // Calculate pending tasks (Pending Invoices & Scheduled Appointments)
                const pendingCount = invoices.filter(i => i.status === 'Pending').length +
                    appointments.filter(a => a.status === 'Scheduled').length;

                // Sort and grab 3 most recent appointments
                const recentApps = [...appointments]
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 3);

                setMetrics({
                    patients: patients.length,
                    consultations: appointments.length,
                    revenue: totalRevenue,
                    pending: pendingCount,
                    recent: recentApps
                });

            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            }
        };

        fetchDashboardData();
    }, []);

    const stats = [
        { title: 'Total Patients', value: metrics.patients.toLocaleString(), icon: Users, change: 'Lifetime', color: 'text-blue-500' },
        { title: 'Total Consultations', value: metrics.consultations.toLocaleString(), icon: Calendar, change: 'Lifetime', color: 'text-indigo-500' },
        { title: 'Total Revenue', value: `$${metrics.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: BadgeDollarSign, change: 'Lifetime', color: 'text-emerald-500' },
        { title: 'Pending Tasks', value: metrics.pending.toString(), icon: Activity, change: 'Action Req', color: 'text-amber-500' },
    ];

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-8 h-1 bg-blue-600 rounded-full" />
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-blue-500">Analytics</span>
                    </div>
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-4xl font-black tracking-tight text-slate-900 dark:text-white/90"
                    >
                        Clinical <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">Intelligence</span>
                    </motion.h1>
                    <p className="text-slate-500 dark:text-gray-400 mt-2 font-medium">Welcome back, Dr. Sarah. Here's your clinical performance at a glance.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all">
                        Export Report
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl text-white text-sm font-bold transition-all shadow-lg shadow-blue-600/20">
                        New Consultation
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} delay={index * 0.1} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnalyticsChart title="Revenue Growth 2023" type="revenue" />
                <AnalyticsChart title="Treatment Success Rate" type="success" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass rounded-[32px] p-8 border border-slate-200 dark:border-white/5">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Consultations</h3>
                        <button className="text-blue-500 text-sm font-bold hover:text-blue-400 transition-colors">View All</button>
                    </div>
                    <div className="space-y-4">
                        {metrics.recent.length === 0 ? (
                            <p className="text-slate-500 dark:text-gray-500 p-4 text-center">No recent consultations found.</p>
                        ) : (
                            metrics.recent.map((app) => (
                                <div key={app._id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <Users className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white">{app.patient?.firstName} {app.patient?.lastName}</p>
                                            <p className="text-xs text-slate-500 dark:text-gray-500">{app.reason} • {new Date(app.date).toLocaleDateString()} at {app.startTime}</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-gray-600 group-hover:text-blue-500 transition-colors" />
                                </div>
                            ))
                        )}
                    </div>
                </div>
                <div className="glass rounded-[32px] p-8 border border-slate-200 dark:border-white/5">
                    <h3 className="text-xl font-bold mb-8 text-slate-900 dark:text-white">Clinical Tasks</h3>
                    <div className="space-y-6">
                        {[
                            { label: 'Write lab report', time: '10:00 AM', status: 'Pending' },
                            { label: 'Follow-up Call', time: '11:30 AM', status: 'Completed' },
                            { label: 'Invoice Generation', time: '01:00 PM', status: 'Pending' },
                        ].map((task, i) => (
                            <div key={i} className="flex gap-4">
                                <div className={`w-1 h-12 rounded-full ${task.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white/90">{task.label}</p>
                                    <p className="text-xs text-slate-500 dark:text-gray-500">{task.time} • <span className={task.status === 'Completed' ? 'text-emerald-600 dark:text-emerald-500' : 'text-blue-600 dark:text-blue-500'}>{task.status}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
