import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, FileText, Activity } from 'lucide-react';
import { format } from 'date-fns';

const TimelineItem = ({ date, title, description, icon: Icon, type, teeth }) => {
    return (
        <div className="relative pl-8 pb-12 last:pb-0 group">
            {/* Line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 group-last:bg-transparent" />

            {/* Icon Dot */}
            <div className="absolute left-[-16px] top-0 w-8 h-8 rounded-full bg-black border border-white/10 flex items-center justify-center z-10 group-hover:border-blue-500/50 transition-colors shadow-lg">
                <Icon className={`w-4 h-4 ${type === 'Procedure' ? 'text-emerald-400' :
                        type === 'Finding' ? 'text-blue-400' : 'text-gray-400'
                    }`} />
            </div>

            <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                        {format(new Date(date), 'MMM d, yyyy')}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-lg border ${type === 'Procedure' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                            'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}>
                        {type}
                    </span>
                </div>

                <h4 className="text-white font-bold tracking-tight">{title}</h4>

                <div className="glass rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all">
                    <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
                    {teeth && teeth.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {teeth.map(t => (
                                <span key={t} className="px-2 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-gray-500 border border-white/5">
                                    Tooth {t}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const TreatmentTimeline = ({ records }) => {
    if (!records || records.length === 0) {
        return (
            <div className="p-12 glass rounded-[32px] border border-dashed border-white/10 flex flex-col items-center justify-center text-gray-500">
                <Clock className="w-12 h-12 mb-4 opacity-10" />
                <p className="font-medium">No treatment history found.</p>
            </div>
        );
    }

    return (
        <div className="p-4">
            {records.map((record, i) => (
                <TimelineItem
                    key={i}
                    date={record.date}
                    title={record.title}
                    description={record.description}
                    icon={record.type === 'Procedure' ? CheckCircle2 : Activity}
                    type={record.type}
                    teeth={record.teeth}
                />
            ))}
        </div>
    );
};

export default TreatmentTimeline;
