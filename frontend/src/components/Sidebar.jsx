import React from 'react';
import { LayoutDashboard, Users, Calendar, FileText, BadgeDollarSign, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../store/authStore';

const Sidebar = ({ onNavigate, activePage }) => {
    const { logout, user } = useAuth();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
        { icon: Users, label: 'Patients', id: 'patients' },
        { id: 'agenda', label: 'Agenda', icon: Calendar },
        { icon: FileText, label: 'Records', id: 'records' },
        { id: 'invoices', label: 'Invoices', icon: FileText },
    ];

    return (
        <aside className="w-64 border-r border-slate-200 dark:border-white/5 flex flex-col h-screen bg-white/80 dark:bg-black/40 backdrop-blur-xl shrink-0 transition-colors">
            <div className="p-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                        <span className="font-bold text-white text-xl">C</span>
                    </div>
                    <div>
                        <h2 className="font-bold tracking-tight">ClinicManager</h2>
                        <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">v2.0 Pro</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {navItems.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => onNavigate(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group ${activePage === item.id
                            ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                            : 'text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                            }`}
                    >
                        <item.icon className={`w-5 h-5 transition-colors ${activePage === item.id ? 'text-blue-600 dark:text-blue-400' : 'group-hover:text-slate-900 dark:group-hover:text-white'}`} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-white/5 transition-colors">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-white/5 mb-2 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-sm font-bold text-white">
                        KS
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-semibold truncate text-slate-900 dark:text-white">{user?.name || 'Dr. Krish'}</p>
                        <p className="text-xs text-slate-500 dark:text-gray-500 truncate capitalize">{user?.role || 'Administrator'}</p>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
