import React, { useEffect, useState } from 'react';
import { Scan, Brain, CheckCircle2 } from 'lucide-react';

const AIProcessingOverlay = ({ isProcessing, onComplete }) => {
    const [step, setStep] = useState(0);

    const steps = [
        { label: "Scanning Document...", icon: Scan },
        { label: "Performing OCR Extraction...", icon: Scan },
        { label: "Identifying Medical Entities...", icon: Brain },
        { label: "Generating Clinical Insights...", icon: Brain },
        { label: "Structure Normalization...", icon: CheckCircle2 },
    ];

    useEffect(() => {
        if (isProcessing) {
            setStep(0);
            const interval = setInterval(() => {
                setStep(prev => {
                    if (prev >= steps.length - 1) {
                        clearInterval(interval);
                        setTimeout(onComplete, 500);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 700); // 700ms per step = 3.5s total approx

            return () => clearInterval(interval);
        }
    }, [isProcessing]);

    if (!isProcessing) return null;

    return (
        <div className="fixed inset-0 z-50 bg-bg-dark/90 backdrop-blur-md flex flex-col items-center justify-center">
            <div className="w-full max-w-md p-8 relative">
                {/* Scanning Line Animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-[scan-line_2s_infinite]"></div>

                <div className="flex flex-col items-center gap-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-4 border-white/10 flex items-center justify-center">
                            <Brain size={40} className="text-primary animate-pulse" />
                        </div>
                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>

                    <div className="space-y-4 w-full">
                        {steps.map((s, idx) => (
                            <div
                                key={idx}
                                className={`flex items-center gap-3 transition-all duration-300 ${idx === step ? 'opacity-100 scale-105 text-primary font-bold' :
                                        idx < step ? 'opacity-40 text-secondary' : 'opacity-20'
                                    }`}
                            >
                                {idx < step ? <CheckCircle2 size={18} /> : <s.icon size={18} />}
                                <span>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIProcessingOverlay;
