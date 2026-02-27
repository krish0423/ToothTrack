import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, User, Info, MoreVertical } from 'lucide-react';
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from 'date-fns';
import AppointmentModal from '../components/AppointmentModal';
import { apiClient } from '../utils/apiClient';

const Agenda = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        try {
            const data = await apiClient.get('/appointments');
            setAppointments(data);
        } catch (error) {
            console.error('Failed to fetch appointments:', error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchAppointments();
    }, []);

    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
    const weekDays = [...Array(7)].map((_, i) => addDays(weekStart, i));

    const hours = [...Array(12)].map((_, i) => `${i + 8}:00`); // 8 AM to 8 PM

    const nextWeek = () => setCurrentDate(addWeeks(currentDate, 1));
    const prevWeek = () => setCurrentDate(subWeeks(currentDate, 1));

    return (
        <div className="space-y-8 h-full flex flex-col">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Clinic Agenda</h1>
                    <p className="text-slate-500 dark:text-gray-400 mt-1">Manage appointments and doctor availability.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex p-1 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
                        <button onClick={prevWeek} className="p-2 hover:bg-slate-200 dark:hover:bg-white/5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all">
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <div className="px-4 flex items-center font-semibold text-sm tracking-wide text-slate-900 dark:text-white">
                            {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
                        </div>
                        <button onClick={nextWeek} className="p-2 hover:bg-slate-200 dark:hover:bg-white/5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        New Appointment
                    </button>
                </div>
            </header>

            <div className="flex-1 glass rounded-[32px] overflow-hidden flex flex-col border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-2xl">
                {/* Calendar Header */}
                <div className="grid grid-cols-8 border-b border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02]">
                    <div className="p-4 border-r border-slate-200 dark:border-white/5"></div>
                    {weekDays.map((day, i) => (
                        <div key={i} className={`p-4 text-center border-r border-slate-200 dark:border-white/5 last:border-r-0 ${isSameDay(day, new Date()) ? 'bg-blue-50 dark:bg-blue-600/5' : ''}`}>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 dark:text-gray-500 mb-1">{format(day, 'EEE')}</p>
                            <p className={`text-xl font-bold ${isSameDay(day, new Date()) ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white/90'}`}>{format(day, 'd')}</p>
                        </div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    <div className="grid grid-cols-8 min-h-[800px]">
                        {/* Time Column */}
                        <div className="border-r border-slate-200 dark:border-white/5">
                            {hours.map((hour, i) => (
                                <div key={i} className="h-20 p-2 text-[10px] font-bold text-slate-400 dark:text-gray-600 text-right border-b border-slate-200 dark:border-white/5">
                                    {hour}
                                </div>
                            ))}
                        </div>

                        {/* Days Columns */}
                        {weekDays.map((day, dayIdx) => (
                            <div key={dayIdx} className="relative border-r border-slate-200 dark:border-white/5 last:border-r-0">
                                {hours.map((_, i) => (
                                    <div key={i} className="h-20 border-b border-slate-100 dark:border-white/[0.03]"></div>
                                ))}

                                {/* Appointments Overlay */}
                                <AnimatePresence>
                                    {appointments
                                        .filter(app => format(new Date(app.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'))
                                        .map((app, i) => {
                                            const startHour = parseInt(app.startTime.split(':')[0]);
                                            const startMin = parseInt(app.startTime.split(':')[1]);
                                            const top = (startHour - 8) * 80 + (startMin / 60) * 80;

                                            return (
                                                <motion.div
                                                    key={app._id}
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className={`absolute left-1 right-1 p-3 rounded-2xl shadow-xl overflow-hidden group cursor-pointer border ${app.type === 'Orthodontics'
                                                        ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                                                        : 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-400'
                                                        }`}
                                                    style={{ top: `${top}px`, height: '70px' }}
                                                >
                                                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${app.type === 'Orthodontics' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                                                    <div className="flex justify-between items-start">
                                                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">{app.startTime} - {app.endTime}</p>
                                                        <MoreVertical className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <p className="font-bold text-sm text-slate-900 dark:text-white/90 truncate mt-0.5">{app.patient?.firstName} {app.patient?.lastName}</p>
                                                    <p className="text-[10px] opacity-60 truncate font-medium">{app.reason}</p>
                                                </motion.div>
                                            );
                                        })}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Current Time Indicator (Visual) */}
                    <div className="absolute left-0 right-0 border-t-2 border-red-500/40 pointer-events-none z-10" style={{ top: '240px' }}>
                        <div className="w-2 h-2 rounded-full bg-red-500 absolute -left-1 -top-[5px]" />
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <AppointmentModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSave={async (data) => {
                            try {
                                await apiClient.post('/appointments', data);
                                fetchAppointments(); // Refresh list immediately
                            } catch (error) {
                                console.error('Failed to create appointment:', error);
                            }
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Agenda;
