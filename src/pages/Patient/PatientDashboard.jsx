import React from 'react';
import { Activity, Calendar, FileText, Heart, ShieldCheck } from 'lucide-react';
import { useEHR } from '../../context/EHRContext';

const PatientDashboard = () => {
    const { currentUser, getPatientRecords } = useEHR();

    // For demo, we assume the logged-in user is "Sarah Jenkins" (P-1001) or whoever matches currentUser if implemented fully
    // But currentUser logic in context sets name based on role.
    // For specific "Patient" role, context sets name to Sarah. 
    // We'll just fetch P-1001 for demo purposes.
    const patientId = "P-1001";
    const records = getPatientRecords(patientId);

    // Safe check if records exist
    const latestRecord = records.length > 0 ? records[0] : null;
    const healthScore = 85; // Mock Health Score

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-10">
            {/* Health Score Hero */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div className="w-full md:w-auto">
                        <h2 className="text-3xl font-bold mb-2">Hello, {currentUser.name.split(' ')[0]}</h2>
                        <p className="text-blue-100 mb-6 max-w-md">
                            Your latest health analysis is available. Your vitals are stable, but please review the new recommendations.
                        </p>
                        <button className="bg-white/10 text-white border border-white/20 px-6 py-2 rounded-full font-bold hover:bg-white/20 transition-colors shadow-lg backdrop-blur-sm">
                            View Analysis
                        </button>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-6xl font-bold text-red-500 mb-2 drop-shadow-lg">
                            {healthScore}
                        </div>
                        <div className="font-bold text-lg tracking-wide opacity-90">Health Score</div>
                    </div>
                </div>
            </div>

            {/* Vitals Grid */}
            {/* Vitals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-card border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all hover:transform hover:-translate-y-1 shadow-lg">
                    <div className="flex items-center gap-3 text-muted text-sm mb-3 font-medium tracking-wide border-b border-white/5 pb-2">
                        <Heart size={18} className="text-secondary" /> Heart Rate
                    </div>
                    <div className="text-3xl font-bold text-white flex items-baseline gap-2">
                        {latestRecord?.data?.vitals?.hr || '--'} <span className="text-sm font-normal text-muted">bpm</span>
                    </div>
                </div>
                <div className="bg-card border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all hover:transform hover:-translate-y-1 shadow-lg">
                    <div className="flex items-center gap-3 text-muted text-sm mb-3 font-medium tracking-wide border-b border-white/5 pb-2">
                        <Activity size={18} className="text-primary" /> Blood Pressure
                    </div>
                    <div className="text-3xl font-bold text-white">
                        {latestRecord?.data?.vitals?.bp || '--'}
                    </div>
                </div>
                <div className="bg-card border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all hover:transform hover:-translate-y-1 shadow-lg">
                    <div className="flex items-center gap-3 text-muted text-sm mb-3 font-medium tracking-wide border-b border-white/5 pb-2">
                        <ShieldCheck size={18} className="text-green-400" /> Status
                    </div>
                    <div className="text-3xl font-bold text-green-400">
                        Stable
                    </div>
                </div>
                <div className="bg-card border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all hover:transform hover:-translate-y-1 shadow-lg">
                    <div className="flex items-center gap-3 text-muted text-sm mb-3 font-medium tracking-wide border-b border-white/5 pb-2">
                        <Calendar size={18} className="text-indigo-400" /> Last Visit
                    </div>
                    <div className="text-xl font-bold text-white pt-1">
                        {latestRecord?.date || 'N/A'}
                    </div>
                </div>
            </div>

            {/* Timeline */}
            {/* Timeline */}
            <div className="bg-card border border-white/10 rounded-2xl p-8 shadow-lg">
                <h3 className="font-bold text-2xl mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="text-primary" size={24} />
                    </div>
                    Medical Timeline
                </h3>

                <div className="space-y-8 pl-2">
                    {records.map((rec, idx) => (
                        <div key={rec.id} className="relative pl-8 border-l-2 border-white/10 ml-3 last:border-0 pb-2">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-bg-dark border-4 border-primary shadow-lg shadow-primary/50"></div>

                            <div className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-all group hover:transform hover:translate-x-1 border border-white/5">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3 gap-2">
                                    <div className="font-bold text-lg text-white group-hover:text-primary transition-colors flex items-center gap-2">
                                        {rec.type}
                                    </div>
                                    <div className="text-xs text-muted font-medium bg-bg-dark px-3 py-1.5 rounded-full border border-white/10 self-start md:self-auto uppercase tracking-wider">
                                        {rec.date}
                                    </div>
                                </div>

                                <div className="text-sm text-gray-300 mb-4 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">
                                    {rec.data.notes}
                                </div>

                                {rec.data.medications && rec.data.medications.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {rec.data.medications.map((m, i) => (
                                            <span key={i} className="text-xs font-medium bg-blue-500/10 text-blue-300 px-3 py-1.5 rounded-md border border-blue-500/20 flex items-center gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                                {m}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {records.length === 0 && (
                        <div className="text-center py-12 text-muted italic bg-white/5 rounded-xl border border-dashed border-white/10">
                            No medical records found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
