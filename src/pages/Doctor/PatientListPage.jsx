import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, User } from 'lucide-react';
import { useEHR } from '../../context/EHRContext';

const PatientListPage = () => {
    const navigate = useNavigate();
    const { patients } = useEHR();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Patient Directory</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-muted" size={18} />
                    <input
                        type="text"
                        placeholder="Search by Name or ID..."
                        className="pl-10 pr-4 py-2 bg-card border border-white/10 rounded-full w-64 focus:border-primary focus:outline-none transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPatients.map(patient => (
                    <div
                        key={patient.id}
                        onClick={() => navigate(`/doctor/patients/${patient.id}`)}
                        className="bg-card border border-white/10 rounded-xl p-6 cursor-pointer hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-16 h-16 rounded-full bg-gray-700 overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors">
                                <img src={patient.avatar} alt={patient.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="px-2 py-1 bg-white/5 rounded text-xs text-muted font-mono">{patient.id}</div>
                        </div>

                        <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{patient.name}</h3>
                        <div className="text-sm text-muted mb-4">{patient.age} Yrs • {patient.gender} • {patient.bloodType}</div>

                        <div className="bg-bg-dark/50 rounded-lg p-3 text-sm mb-4">
                            <div className="text-xs text-muted uppercase font-bold mb-1">Diagnosed Condition</div>
                            <div className="text-white truncate">{patient.history.join(', ') || 'Healthy'}</div>
                        </div>

                        <div className="flex items-center justify-end text-primary text-sm font-medium gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            View Records <ChevronRight size={16} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PatientListPage;
