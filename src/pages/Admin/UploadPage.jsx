import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, AlertTriangle, FileText, Activity, Save } from 'lucide-react';
import FileDropzone from '../../components/Upload/FileDropzone';
import AIProcessingOverlay from '../../components/Upload/AIProcessingOverlay';
import { simulateAIExtraction } from '../../utils/mockData';
import { useEHR } from '../../context/EHRContext';

const UploadPage = () => {
    const navigate = useNavigate();
    const { addRecord, patients } = useEHR();
    const [isProcessing, setIsProcessing] = useState(false);
    const [extractedData, setExtractedData] = useState(null);
    const [selectedPatient, setSelectedPatient] = useState('');

    const handleFileSelect = async (file) => {
        if (file) {
            setIsProcessing(true);
            // Processing is handled by the Overlay simulation + actual data fetch
            const result = await simulateAIExtraction(file);
            // Wait for overlay animation to catch up if needed, or just set data
            setTimeout(() => {
                setExtractedData(result);
                setIsProcessing(false);
            }, 3500); // Matches the mock delay roughly
        }
    };

    const handleSave = () => {
        if (!selectedPatient) {
            alert("Please link to a patient ID");
            return;
        }

        const newRecord = {
            id: `REC-${Date.now()}`,
            patientId: selectedPatient,
            date: new Date().toISOString().split('T')[0],
            type: "Scanned Report",
            doctor: "Pending Review",
            status: "Verified",
            data: {
                diagnosis: extractedData.diagnosis,
                vitals: extractedData.vitals,
                medications: extractedData.medications,
                notes: extractedData.notes
            },
            aiInsights: extractedData.aiInsights
        };

        addRecord(newRecord);
        navigate('/admin'); // Go back to dashboard
    };

    return (
        <div className={`max-w-4xl mx-auto ${!extractedData ? 'min-h-[calc(100vh-140px)] flex flex-col justify-center' : ''}`}>
            <AIProcessingOverlay isProcessing={isProcessing} />

            <h2 className={`text-3xl font-bold mb-8 ${!extractedData ? 'text-center' : 'mb-6'}`}>Digitize Medical Record</h2>

            {!extractedData ? (
                <div className="animate-fade-in w-full flex justify-center">
                    <FileDropzone onFileSelect={handleFileSelect} />
                </div>
            ) : (
                <div className="animate-slide-up space-y-6">
                    <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3 text-primary">
                            <Check size={20} />
                            <span className="font-bold">AI Extraction Complete</span>
                        </div>
                        <div className="text-sm text-muted">Confidence Score: <span className="text-white font-bold">{(extractedData.aiInsights.confidence * 100).toFixed(0)}%</span></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Col: Extracted Data Form */}
                        <div className="space-y-4">
                            <div className="bg-card p-6 rounded-xl border border-white/10">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <FileText size={20} className="text-blue-400" />
                                    Clinical Data
                                </h3>

                                <div className="space-y-3">
                                    <label className="block text-xs uppercase text-muted font-bold">Patient Link</label>
                                    <select
                                        className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white"
                                        value={selectedPatient}
                                        onChange={(e) => setSelectedPatient(e.target.value)}
                                    >
                                        <option value="">-- Select Patient --</option>
                                        {patients.map(p => (
                                            <option key={p.id} value={p.id}>{p.id} - {p.name}</option>
                                        ))}
                                    </select>

                                    <label className="block text-xs uppercase text-muted font-bold">Diagnosis</label>
                                    <input
                                        type="text"
                                        className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white"
                                        defaultValue={extractedData.diagnosis}
                                    />

                                    <div className="grid grid-cols-3 gap-2">
                                        <div>
                                            <label className="block text-xs uppercase text-muted font-bold">BP</label>
                                            <input className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white" defaultValue={extractedData.vitals.bp} />
                                        </div>
                                        <div>
                                            <label className="block text-xs uppercase text-muted font-bold">HR</label>
                                            <input className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white" defaultValue={extractedData.vitals.hr} />
                                        </div>
                                        <div>
                                            <label className="block text-xs uppercase text-muted font-bold">Temp</label>
                                            <input className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white" defaultValue={extractedData.vitals.temp} />
                                        </div>
                                    </div>

                                    <label className="block text-xs uppercase text-muted font-bold">Medications</label>
                                    <textarea
                                        className="w-full bg-bg-dark border border-white/20 rounded p-2 text-white h-20"
                                        defaultValue={extractedData.medications.join(', ')}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Col: AI Insights */}
                        <div className="space-y-4">
                            <div className="bg-card p-6 rounded-xl border border-white/10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Activity size={100} />
                                </div>

                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Activity size={20} className="text-secondary" />
                                    AI Analysis
                                </h3>

                                <div className="mb-6">
                                    <div className="text-sm text-muted mb-1">Risk Assessment</div>
                                    <div className={`text-2xl font-bold ${extractedData.aiInsights.riskLevel === 'High' ? 'text-accent' : 'text-green-400'}`}>
                                        {extractedData.aiInsights.riskLevel} Risk Detected
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-sm text-muted">Suggested Actions:</div>
                                    {extractedData.aiInsights.suggestions.map((s, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm bg-white/5 p-2 rounded">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                                            {s}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-white/10">
                        <button
                            onClick={() => setExtractedData(null)}
                            className="px-6 py-2 text-muted hover:text-white transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-6 py-2 bg-primary hover:bg-primary-hover text-bg-dark font-bold rounded-lg flex items-center gap-2 shadow-lg shadow-primary/20"
                        >
                            <Save size={18} />
                            Approve & Digitize
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadPage;
