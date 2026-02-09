import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useEHR } from '../../context/EHRContext';

const MainLayout = () => {
    const { loading } = useEHR();

    if (loading) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-bg-dark text-primary gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <div className="animate-pulse">Loading System Modules...</div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-bg-dark text-main">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto" style={{ marginLeft: 'var(--sidebar-width)' }}>
                {/* Top Header Placeholder if needed, otherwise just content */}
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Dashboard Overview
                    </h1>
                    <div className="flex gap-4">
                        {/* Notification icon or similar could go here */}
                        <div className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                            <span className="w-2 h-2 bg-accent rounded-full absolute top-8 right-8 animate-pulse"></span>
                            🔔
                        </div>
                    </div>
                </header>

                <div className="animate-fade-in">
                    <Outlet />
                </div>
            </main>

            {/* Global CSS Animation for fade-in */}
            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
        </div>
    );
};

export default MainLayout;
