import React, { useCallback, useState } from 'react';
import { UploadCloud, Mic, File, X } from 'lucide-react';

const FileDropzone = ({ onFileSelect }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isListening, setIsListening] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        setSelectedFile(file);
        onFileSelect(file);
    };

    const clearFile = () => {
        setSelectedFile(null);
        onFileSelect(null);
    };

    const toggleListening = () => {
        setIsListening(!isListening);
        // Simulate "listening" interaction
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {!selectedFile ? (
                <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={`
            relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 w-full
            ${isDragging ? 'border-primary bg-primary/10 scale-[1.02]' : 'border-white/20 hover:border-white/40 bg-card'}
          `}
                >
                    <input
                        type="file"
                        className="hidden"
                        id="file-upload"
                        onChange={handleChange}
                        accept=".pdf,.png,.jpg,.jpeg"
                    />

                    <div className="w-16 h-16 rounded-full bg-bg-dark flex items-center justify-center mb-4 shadow-lg border border-white/10">
                        <UploadCloud size={32} className="text-primary" />
                    </div>

                    <h3 className="text-xl font-bold mb-2">Upload Medical Records</h3>
                    <p className="text-muted mb-6 max-w-sm">
                        Drag & Drop files here or click to browse. <br />
                        Supports PDF, JPG, PNG (Simulated OCR)
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 w-full">
                        <label
                            htmlFor="file-upload"
                            className="px-6 py-2 bg-primary hover:bg-primary-hover text-bg-dark font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap"
                        >
                            Select File
                        </label>

                        <button
                            onClick={toggleListening}
                            className={`
                px-6 py-2 flex items-center gap-2 rounded-full border transition-all whitespace-nowrap
                ${isListening ? 'border-accent text-accent animate-pulse' : 'border-white/20 hover:border-white/40'}
              `}
                        >
                            <Mic size={18} />
                            <span>{isListening ? 'Listening...' : 'Voice Input'}</span>
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-card border border-white/10 rounded-xl p-6 flex items-center justify-between animate-fade-in">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                            <File size={24} />
                        </div>
                        <div>
                            <div className="font-bold">{selectedFile.name}</div>
                            <div className="text-xs text-muted">{(selectedFile.size / 1024).toFixed(2)} KB • Ready to Process</div>
                        </div>
                    </div>
                    <button onClick={clearFile} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={20} className="text-muted" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default FileDropzone;
