import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Calendar, Clock, Clipboard, Check, Plus } from 'lucide-react';
import { apiClient } from '../utils/apiClient';

const AppointmentModal = ({ isOpen, onClose, selectedDate, onSave }) => {
    const [patients, setPatients] = useState([]);
    const [formData, setFormData] = useState({
        patient: '',
        date: selectedDate || new Date().toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '10:00',
        reason: '',
        type: 'Odontology',
        notes: ''
    });

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const data = await apiClient.get('/patients');
                setPatients(data);
                if (data.length > 0 && !formData.patient) {
                    setFormData(prev => ({ ...prev, patient: data[0]._id }));
                }
            } catch (error) {
                console.error('Failed to fetch patients:', error);
            }
        };
        fetchPatients();
    }, []);

    const types = ['Odontology', 'Orthodontics', 'Checkup', 'Emergency'];

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-xl glass rounded-[32px] overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
            >
                <div className="p-6 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
                    <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <Plus className="w-4 h-4 text-white" />
                        </div>
                        New Appointment
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-white/5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest ml-1">Patient</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-gray-500" />
                                <select
                                    className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all appearance-none text-slate-900 dark:text-white"
                                    value={formData.patient}
                                    onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Select a patient</option>
                                    {patients.map(p => (
                                        <option key={p._id} value={p._id}>
                                            {p.firstName} {p.lastName} (ID: {p._id.substr(-4)})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest ml-1">Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-4 text-slate-400 dark:text-gray-500" />
                                    <input
                                        type="date"
                                        className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-slate-900 dark:text-white"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest ml-1">Start Time</label>
                                <div className="relative">
                                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-4 text-slate-400 dark:text-gray-500" />
                                    <input
                                        type="time"
                                        className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-slate-900 dark:text-white"
                                        value={formData.startTime}
                                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest ml-1">Appointment Type</label>
                            <div className="flex gap-2">
                                {types.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type })}
                                        className={`flex-1 py-3 rounded-2xl text-xs font-bold transition-all border ${formData.type === type
                                            ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
                                            : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest ml-1">Reason for consultation</label>
                            <textarea
                                className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 px-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all h-24 resize-none placeholder:text-slate-400 dark:placeholder:text-gray-600 text-slate-900 dark:text-white"
                                placeholder="Brief description of the treatment or reason..."
                                value={formData.reason}
                                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 font-bold py-4 rounded-2xl transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-2"
                        >
                            <Check className="w-5 h-5" />
                            Schedule Appointment
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default AppointmentModal;
