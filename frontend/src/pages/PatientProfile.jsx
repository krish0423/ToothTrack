import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Phone, Mail, MapPin, Calendar, Clipboard, Activity, ArrowLeft, Edit3, Trash2, CheckCircle2 } from 'lucide-react';
import Odontogram from '../components/Odontogram';
import TreatmentTimeline from '../components/TreatmentTimeline';
import { apiClient } from '../utils/apiClient';

const PatientProfile = ({ patient, onBack }) => {
    const [activeTab, setActiveTab] = useState('general');
    const [findings, setFindings] = useState([]);
    const [selectedTooth, setSelectedTooth] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRecords = async () => {
        try {
            const records = await apiClient.get(`/medical-records?patientId=${patient._id}`);

            // Extract latest findings
            const odoRecord = records.find(r => r.type === 'Odontology' && r.findings?.length > 0);
            if (odoRecord) {
                setFindings(odoRecord.findings);
            }

            // Transform records into timeline history
            const timelineHistory = records.map(record => ({
                date: new Date(record.date),
                type: record.type === 'Odontology' ? 'Procedure' : 'Finding',
                title: record.procedures?.[0]?.description || record.type,
                description: record.notes || 'Clinical record entered',
                teeth: record.findings?.map(f => f.toothNumber) || record.procedures?.map(p => p.toothNumber) || []
            }));

            setHistory(timelineHistory);
        } catch (error) {
            console.error('Failed to fetch records:', error);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchRecords();
    }, [patient._id]);

    const handleToothClick = (number) => {
        setSelectedTooth(number);
    };

    const updateToothStatus = (condition) => {
        const updated = findings.slice();
        const index = updated.findIndex(f => f.toothNumber === selectedTooth);
        if (index > -1) {
            if (condition === 'Healthy') updated.splice(index, 1);
            else updated[index].condition = condition;
        } else {
            if (condition !== 'Healthy') updated.push({ toothNumber: selectedTooth, condition });
        }
        setFindings(updated);
        setSelectedTooth(null);
    };

    const saveFindings = async () => {
        try {
            await apiClient.post('/medical-records', {
                patient: patient._id,
                type: 'Odontology',
                findings: findings,
                notes: 'Updated via Odontogram interface'
            });
            fetchRecords();
        } catch (error) {
            console.error('Failed to save findings:', error);
        }
    };

    const tabs = [
        { id: 'general', label: 'General Data', icon: User },
        { id: 'agenda', label: 'Agenda', icon: Calendar },
        { id: 'odontology', label: 'Odontology File', icon: Activity },
        { id: 'orthodontics', label: 'Orthodontics File', icon: Clipboard },
    ];

    return (
        <div className="space-y-6">
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors group mb-2"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Patients
            </button>

            <div className="glass rounded-3xl p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full -mr-20 -mt-20" />

                <div className="flex flex-col items-center gap-4 shrink-0">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-4xl font-bold text-white shadow-xl shadow-blue-900/40 border-4 border-slate-100 dark:border-white/5">
                        {patient.firstName[0]}{patient.lastName[0]}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${patient.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-gray-500/10 text-gray-500 border-gray-500/20'
                        }`}>
                        {patient.status}
                    </span>
                </div>

                <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white/90">{patient.firstName} {patient.lastName}</h1>
                            <p className="text-blue-600 dark:text-blue-400 font-medium mt-1">Patient ID: OCM-{patient._id.padStart(4, '0')}</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all border border-slate-200 dark:border-white/10">
                                <Edit3 className="w-5 h-5" />
                            </button>
                            <button className="p-3 rounded-2xl bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 dark:text-red-500 transition-all border border-red-200 dark:border-red-500/20">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                        <div className="flex items-center gap-3 text-slate-500 dark:text-gray-400">
                            <Phone className="w-5 h-5 text-blue-500/70" />
                            <span className="text-sm">{patient.phone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-500 dark:text-gray-400">
                            <Mail className="w-5 h-5 text-indigo-500/70" />
                            <span className="text-sm truncate">{patient.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-500 dark:text-gray-400">
                            <MapPin className="w-5 h-5 text-emerald-500/70" />
                            <span className="text-sm">New York, USA</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex p-1.5 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 w-fit">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${activeTab === tab.id
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                            : 'text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5'
                            }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="min-h-[400px]">
                {activeTab === 'general' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                    >
                        <div className="glass rounded-3xl p-8 space-y-6">
                            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                <Clipboard className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                                Medical Information
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Medical History</label>
                                    <p className="mt-1 text-slate-700 dark:text-gray-300">No significant chronic conditions. Non-smoker.</p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-500 dark:text-gray-500 uppercase tracking-widest">Allergies</label>
                                    <p className="mt-1 text-red-600 dark:text-red-400/80 font-medium">Penicillin, Latex</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass rounded-3xl p-8 space-y-6">
                            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                <Activity className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                                Latest Vital Signs
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                                    <p className="text-xs text-slate-500 dark:text-gray-500">Blood Pressure</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">120/80 mmHg</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                                    <p className="text-xs text-slate-500 dark:text-gray-500">Heart Rate</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">72 bpm</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'odontology' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                <Activity className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                                Electronic Odontogram
                            </h3>
                            <button
                                onClick={saveFindings}
                                className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                Save Findings
                            </button>
                        </div>

                        <Odontogram findings={findings} onToothClick={handleToothClick} />

                        <AnimatePresence>
                            {selectedTooth && (
                                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="w-full max-w-sm glass rounded-3xl p-6 border border-slate-200 dark:border-white/10"
                                    >
                                        <h4 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Update Tooth {selectedTooth}</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['Healthy', 'Cavity', 'Filling', 'Missing'].map(status => (
                                                <button
                                                    key={status}
                                                    onClick={() => updateToothStatus(status)}
                                                    className={`p-3 rounded-2xl text-xs font-bold transition-all border ${findings.find(f => f.toothNumber === selectedTooth)?.condition === status
                                                        ? 'bg-blue-600 border-blue-500 text-white'
                                                        : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'
                                                        }`}
                                                >
                                                    {status}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            onClick={() => setSelectedTooth(null)}
                                            className="w-full mt-4 p-3 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all text-xs font-bold"
                                        >
                                            Cancel
                                        </button>
                                    </motion.div>
                                </div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
                {activeTab === 'orthodontics' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                <Clipboard className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                                Treatment Timeline
                            </h3>
                        </div>

                        <TreatmentTimeline records={history} />
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default PatientProfile;
