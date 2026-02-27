import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Tooth = ({ number, status, onClick }) => {
    // Simple functional representation of a tooth using SVG paths
    // In a real production app, these would be precise SVG paths for each tooth type
    const getStatusColor = () => {
        switch (status) {
            case 'Cavity': return '#f43f5e';
            case 'Filling': return '#3b82f6';
            case 'Missing': return '#18181b';
            case 'Healthy': return '#10b981';
            default: return '#374151'; // Default gray for empty status
        }
    };

    return (
        <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClick(number)}
            className="relative cursor-pointer group flex flex-col items-center"
        >
            <span className="text-[10px] font-bold text-gray-500 mb-1 group-hover:text-blue-400 transition-colors">{number}</span>
            <div className={`w-12 h-14 rounded-xl border-2 transition-all flex items-center justify-center ${status ? 'border-white/20 bg-white/5 shadow-lg' : 'border-white/5 hover:border-white/10'
                }`}
                style={{ borderColor: status ? getStatusColor() : '' }}
            >
                <svg viewBox="0 0 100 120" className="w-8 h-10 overflow-visible">
                    {/* Tooth crown */}
                    <path
                        d="M20,30 Q20,10 50,10 Q80,10 80,30 L80,70 Q80,90 50,90 Q20,90 20,70 Z"
                        fill={status === 'Missing' ? 'none' : 'currentColor'}
                        style={{ color: getStatusColor() }}
                    />
                    {/* Tooth roots (simplified) */}
                    {status !== 'Missing' && (
                        <path
                            d="M30,90 L35,110 Q40,120 50,110 L65,110 Q70,120 75,110 L70,90"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            style={{ color: getStatusColor() }}
                        />
                    )}
                    {/* Surface areas for granular findings (Innovation: clickable regions within tooth) */}
                    <circle cx="50" cy="50" r="10" fill="white" fillOpacity="0.05" />
                </svg>
            </div>
            {status && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-2 px-2 py-0.5 rounded-full bg-blue-600 text-[8px] font-bold text-white shadow-lg"
                >
                    {status}
                </motion.div>
            )}
        </motion.div>
    );
};

const Odontogram = ({ findings, onToothClick }) => {
    // Adult dentition consists of 32 teeth
    const statusColors = {
        'Cavity': '#f43f5e', // rose-500
        'Filling': '#3b82f6', // blue-500
        'Missing': '#18181b', // zinc-900 (empty)
        'Healthy': '#4b5563', // gray-600 (visible)
    };
    const upperTeeth = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
    const lowerTeeth = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

    const getToothStatus = (number) => {
        const finding = findings.find(f => f.toothNumber === number);
        return finding ? finding.condition : null;
    };

    return (
        <div className="space-y-12 p-8 glass rounded-[32px] border border-white/10 select-none">
            <div className="flex flex-col items-center">
                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500 mb-8">Upper Arch (Maxillary)</label>
                <div className="flex flex-wrap justify-center gap-4">
                    {upperTeeth.map(num => (
                        <Tooth
                            key={num}
                            number={num}
                            status={getToothStatus(num)}
                            onClick={onToothClick}
                        />
                    ))}
                </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent w-full" />

            <div className="flex flex-col items-center">
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    {lowerTeeth.map(num => (
                        <Tooth
                            key={num}
                            number={num}
                            status={getToothStatus(num)}
                            onClick={onToothClick}
                        />
                    ))}
                </div>
                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500">Lower Arch (Mandibular)</label>
            </div>

            <div className="flex justify-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Healthy</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cavity</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Filling</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-800 border border-white/20" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Missing</span>
                </div>
            </div>
        </div>
    );
};

export default Odontogram;
