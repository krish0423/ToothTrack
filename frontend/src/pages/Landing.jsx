import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Shield, Activity, Calendar } from 'lucide-react';
import { useTheme } from '../store/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const Landing = () => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <div className={`min-h-screen ${isDark ? 'bg-[#060606] text-white' : 'bg-slate-50 text-slate-900'} font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-hidden relative transition-colors duration-300`}>
            {/* Background Effects */}
            <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] -z-10 ${isDark ? 'bg-blue-600/20' : 'bg-blue-400/20'}`} />
            <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] -z-10 ${isDark ? 'bg-indigo-600/20' : 'bg-indigo-400/20'}`} />

            {/* Navigation */}
            <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center relative z-20">
                <div className="flex items-center gap-2 text-2xl font-black tracking-tighter">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                        <Activity className="w-5 h-5" />
                    </div>
                    OrthoSmart<span className="text-blue-500">.</span>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all ${isDark ? 'bg-white/5 hover:bg-white/10 text-yellow-400 border border-white/10' : 'bg-black/5 hover:bg-black/10 text-slate-700 border border-black/5'}`}
                    >
                        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <Link to="/login" className="px-6 py-2.5 rounded-full font-bold text-sm bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/30">
                        Sign In
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 flex flex-col lg:flex-row items-center gap-16 relative z-10">
                <div className="flex-1 space-y-8 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${isDark ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-100 text-blue-700 border border-blue-200'}`}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        Next-Gen Clinical Platform
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.1]"
                    >
                        Elevate your <br />
                        <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">dental practice</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}
                    >
                        Complete clinical management system featuring intelligent odontograms,
                        automated invoicing, and actionable analytics. Beautifully designed for modern orthodontists.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                    >
                        <Link to="/login" className="px-8 py-4 rounded-full font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/30 flex items-center gap-2 w-full sm:w-auto justify-center">
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button className={`px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2 w-full sm:w-auto justify-center ${isDark ? 'glass text-white hover:bg-white/5' : 'bg-white text-slate-800 shadow-lg border border-slate-200 hover:bg-slate-50'}`}>
                            View Demo
                        </button>
                    </motion.div>
                </div>

                {/* Hero Visuals */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                    className="flex-1 relative w-full aspect-square max-w-[600px] lg:max-w-none"
                >
                    {/* Abstract Floating UI Elements representing the app */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-[64px] opacity-10 blur-3xl transform rotate-12" />

                    <div className={`absolute top-10 right-10 p-6 rounded-[32px] glass shadow-2xl z-20 w-64 ${isDark ? '' : 'bg-white/80'}`}>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                <Activity className="w-6 h-6" />
                            </div>
                            <div>
                                <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Treatment Plan</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Active</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-[70%]" />
                            </div>
                            <p className={`text-[10px] font-bold text-right uppercase ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>70% Completed</p>
                        </div>
                    </div>

                    <div className={`absolute bottom-20 left-0 p-6 rounded-[32px] glass shadow-2xl z-30 w-72 ${isDark ? '' : 'bg-white/80'}`}>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div>
                                <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Next Appointment</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Dr. Sarah Miller</p>
                            </div>
                        </div>
                        <div className={`p-3 rounded-xl flex justify-between items-center text-sm font-bold ${isDark ? 'bg-white/5 border border-white/5' : 'bg-slate-50 border border-slate-100'}`}>
                            <span>Tomorrow</span>
                            <span className="text-blue-500">10:00 AM</span>
                        </div>
                    </div>

                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-8 rounded-[40px] glass shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] z-10 w-80 aspect-square flex flex-col justify-center items-center gap-6 ${isDark ? 'border-white/10' : 'bg-white/90 border-slate-200'}`}>
                        <Shield className={`w-24 h-24 ${isDark ? 'text-white/20' : 'text-slate-200'}`} />
                        <div className="text-center">
                            <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-800'}`}>Secure Records</h3>
                            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>HIPAA Compliant Data Storage</p>
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
};

export default Landing;
