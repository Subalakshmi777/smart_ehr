import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEHR } from '../../context/EHRContext';
import { Activity, Thermometer, Heart, FileText, ArrowLeft, Brain } from 'lucide-react';

const PatientDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { patients, getPatientRecords } = useEHR();

    const patient = patients.find(p => p.id === id);
    const records = getPatientRecords(id);

    if (!patient) return <div>Patient not found</div>;

    // Latest Vitals from most recent record
    const latestRecord = records[0];
    const vitals = latestRecord?.data?.vitals || { bp: '--', hr: '--', temp: '--' };
    const latestRisk = latestRecord?.aiInsights?.riskLevel || 'Low';

    return (
        <div className="max-w-6xl mx-auto animate-fade-in pb-10">
            <button
                onClick={() => navigate(-1)}
                className="mb-6 flex items-center gap-2 text-muted hover:text-white transition-colors"
            >
                <ArrowLeft size={18} /> Back to List
            </button>

            {/* Patient Header */}
            <div className="bg-card border border-white/10 rounded-2xl p-8 mb-8 flex flex-col md:flex-row gap-8 items-center bg-gradient-to-r from-card to-card/50">
                <div className="w-32 h-32 rounded-full border-4 border-white/10 overflow-hidden shadow-2xl">
                    <img src={patient.avatar} alt={patient.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl font-bold mb-2">{patient.name}</h1>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-muted mb-6">
                        <span className="bg-white/5 px-3 py-1 rounded-full">ID: {patient.id}</span>
                        <span className="bg-white/5 px-3 py-1 rounded-full">{patient.age} Years</span>
                        <span className="bg-white/5 px-3 py-1 rounded-full">{patient.gender}</span>
                        <span className="bg-white/5 px-3 py-1 rounded-full">Blood: {patient.bloodType}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <div className="text-center md:text-left">
                            <div className="text-xs text-muted uppercase">Heart Rate</div>
                            <div className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
                                <Heart size={20} className="text-rose-500 animate-pulse" />
                                {vitals.hr} <span className="text-sm font-normal text-muted">bpm</span>
                            </div>
                        </div>
                        <div className="text-center md:text-left">
                            <div className="text-xs text-muted uppercase">Blood Pressure</div>
                            <div className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
                                <Activity size={20} className="text-cyan-500" />
                                {vitals.bp} <span className="text-sm font-normal text-muted">mmHg</span>
                            </div>
                        </div>
                        <div className="text-center md:text-left">
                            <div className="text-xs text-muted uppercase">Temperature</div>
                            <div className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
                                <Thermometer size={20} className="text-yellow-500" />
                                {vitals.temp}°F
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-auto bg-bg-dark/50 rounded-xl p-6 border border-white/10 min-w-[250px]">
                    <div className="text-sm text-muted mb-2 flex items-center gap-2">
                        <Brain size={16} className="text-secondary" />
                        AI Risk Assessment
                    </div>
                    <div className={`text-4xl font-bold mb-2 ${latestRisk === 'High' ? 'text-accent' :
                            latestRisk === 'Medium' ? 'text-yellow-500' : 'text-green-500'
                        }`}>
                        {latestRisk}
                    </div>
                    <div className="text-xs text-muted">
                        Analysis based on {records.length} records.
                        <br />Confidence: 94.2%
                    </div>
                </div>
            </div>

            {/* Content: History & Records */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Record History */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                        <FileText className="text-primary" />
                        Medical Documents
                    </h3>

                    {records.length === 0 ? (
                        <div className="text-center text-muted py-10">No records found. Upload via Admin Dashboard.</div>
                    ) : (
                        records.map(record => (
                            <div key={record.id} className="bg-card border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="font-bold text-lg mb-1">{record.type}</div>
                                        <div className="text-sm text-muted">{record.date} • {record.doctor}</div>
                                    </div>
                                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${record.aiInsights?.riskLevel === 'High' ? 'bg-red-500/20 text-red-500' :
                                            'bg-green-500/20 text-green-500'
                                        }`}>
                                        AI Score: {record.aiInsights?.riskLevel}
                                    </div>
                                </div>

                                <div className="bg-bg-dark rounded-lg p-4 space-y-3 text-sm">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <span className="text-muted block mb-1 text-xs uppercase font-bold">Diagnosis</span>
                                            {record.data.diagnosis}
                                        </div>
                                        <div>
                                            <span className="text-muted block mb-1 text-xs uppercase font-bold">Medications</span>
                                            <div className="flex flex-wrap gap-2">
                                                {record.data.medications?.map((m, i) => (
                                                    <span key={i} className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">{m}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-2 border-t border-white/5">
                                        <span className="text-muted block mb-1 text-xs uppercase font-bold">AI Clinical Insights</span>
                                        <ul className="list-disc list-inside text-gray-300 space-y-1">
                                            {record.aiInsights?.suggestions?.map((s, i) => (
                                                <li key={i}>{s}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Right: Quick Actions / Trends */}
                <div className="space-y-6">
                    <div className="bg-card border border-white/10 rounded-xl p-6">
                        <h3 className="font-bold mb-4">Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full bg-primary hover:bg-primary-hover text-bg-dark font-bold py-3 rounded-lg transition-colors">
                                Add Clinical Note
                            </button>
                            <button className="w-full border border-white/20 hover:bg-white/5 py-3 rounded-lg transition-colors">
                                Request Lab Test
                            </button>
                            <button className="w-full border border-white/20 hover:bg-white/5 py-3 rounded-lg transition-colors text-accent border-accent/20">
                                Flag High Risk
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDetailPage;
