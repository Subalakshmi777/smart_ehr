import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_PATIENTS, INITIAL_RECORDS } from '../utils/mockData';

const EHRContext = createContext();

export const useEHR = () => {
    const context = useContext(EHRContext);
    if (!context) {
        throw new Error('useEHR must be used within an EHRProvider');
    }
    return context;
};

export const EHRProvider = ({ children }) => {
    // State for "Database"
    const [patients, setPatients] = useState(MOCK_PATIENTS);
    const [records, setRecords] = useState(INITIAL_RECORDS);

    // State for "Session"
    const [currentUser, setCurrentUser] = useState({ role: 'admin', name: 'Admin User' }); // Default to admin for dev
    const [loading, setLoading] = useState(false);

    // Actions
    const addRecord = (newRecord) => {
        setRecords(prev => [newRecord, ...prev]);
    };

    const updateRecord = (id, updates) => {
        setRecords(prev => prev.map(rec => rec.id === id ? { ...rec, ...updates } : rec));
    };

    const getPatientRecords = (patientId) => {
        return records.filter(rec => rec.patientId === patientId);
    };

    // Mock Login Switcher
    const loginAs = (role) => {
        setLoading(true);
        setTimeout(() => {
            let user = { role, name: '' };
            if (role === 'admin') user.name = 'System Admin';
            if (role === 'doctor') user.name = 'Dr. A. Smith';
            if (role === 'patient') user.name = 'Sarah Jenkins'; // Demo patient

            setCurrentUser(user);
            setLoading(false);
        }, 800);
    };

    const value = {
        patients,
        records,
        currentUser,
        loading,
        setLoading,
        addRecord,
        updateRecord,
        getPatientRecords,
        loginAs
    };

    return (
        <EHRContext.Provider value={value}>
            {children}
        </EHRContext.Provider>
    );
};
