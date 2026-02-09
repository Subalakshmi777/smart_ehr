import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { useEHR } from '../../context/EHRContext';

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const { patients, records } = useEHR();

    // Quick Stats Simulation
    const stats = {
        totalPatients: patients.length,
        criticalCases: records.filter(r => r.aiInsights?.riskLevel === 'High').length,
        pendingReview: records.filter(r => r.doctor === 'Pending Review').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card border border-white/10 p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-muted text-sm font-medium">Total Patients</div>
                        <div className="text-3xl font-bold text-white mt-1">{stats.totalPatients}</div>
                    </div>
                    <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400">
                        <Users size={24} />
                    </div>
                </div>

                <div className="bg-card border border-white/10 p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-muted text-sm font-medium">Critical Risks (AI Detected)</div>
                        <div className="text-3xl font-bold text-accent mt-1">{stats.criticalCases}</div>
                    </div>
                    <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-accent">
                        <AlertTriangle size={24} />
                    </div>
                </div>

                <div className="bg-card border border-white/10 p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-muted text-sm font-medium">Pending Approvals</div>
                        <div className="text-3xl font-bold text-yellow-500 mt-1">{stats.pendingReview}</div>
                    </div>
                    <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-500">
                        <Clock size={24} />
                    </div>
                </div>
            </div>

            {/* Recent Patient Activity */}
            <div className="bg-card border border-white/10 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-lg">Recent Patient Records</h3>
                    <button
                        onClick={() => navigate('/doctor/patients')}
                        className="text-sm text-primary hover:text-primary-hover"
                    >
                        View All
                    </button>
                </div>

                <div className="p-0">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-muted text-sm uppercase">
                                <th className="p-4 font-semibold">Patient</th>
                                <th className="p-4 font-semibold">Type</th>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">AI Risk Score</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {records.slice(0, 5).map(record => {
                                const patient = patients.find(p => p.id === record.patientId);
                                return (
                                    <tr key={record.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden">
                                                <img src={patient?.avatar} alt={patient?.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-white">{patient?.name || 'Unknown'}</div>
                                                <div className="text-xs text-muted">ID: {record.patientId}</div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm">{record.type}</td>
                                        <td className="p-4 text-sm text-muted">{record.date}</td>
                                        <td className="p-4">
                                            <span className={`
                                                px-2 py-1 rounded text-xs font-bold
                                                ${record.aiInsights?.riskLevel === 'High' ? 'bg-red-500/20 text-red-500' :
                                                    record.aiInsights?.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                                                        'bg-green-500/20 text-green-500'}
                                            `}>
                                                {record.aiInsights?.riskLevel} Risk
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-1.5 text-xs font-medium">
                                                {record.status === 'Verified' ? (
                                                    <><CheckCircle size={14} className="text-green-500" /> Verified</>
                                                ) : (
                                                    <><Clock size={14} className="text-yellow-500" /> Pending</>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => navigate(`/doctor/patients/${record.patientId}`)}
                                                className="text-primary hover:text-white text-sm font-medium transition-colors"
                                            >
                                                Review
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
