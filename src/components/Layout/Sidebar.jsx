import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, Activity, Settings, LogOut } from 'lucide-react';
import { useEHR } from '../../context/EHRContext';

const Sidebar = () => {
    const { currentUser, loginAs } = useEHR();

    const links = {
        admin: [
            { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
            { to: '/admin/upload', icon: FileText, label: 'Digitize Records' },
            { to: '/admin/settings', icon: Settings, label: 'System Settings' },
        ],
        doctor: [
            { to: '/doctor', icon: LayoutDashboard, label: 'Overview' },
            { to: '/doctor/patients', icon: Users, label: 'My Patients' },
            { to: '/doctor/schedule', icon: Activity, label: 'Schedule' },
        ],
        patient: [
            { to: '/patient', icon: Activity, label: 'My Health' },
            { to: '/patient/records', icon: FileText, label: 'Medical Records' },
            { to: '/patient/profile', icon: Settings, label: 'Profile' },
        ]
    };

    const currentLinks = links[currentUser.role] || [];

    return (
        <aside className="fixed left-0 top-0 h-screen bg-card border-r border-white/10 flex flex-col transition-all duration-300" style={{ width: 'var(--sidebar-width)' }}>
            <div className="h-[70px] flex items-center px-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-bg-dark">AI</div>
                    <span className="font-bold text-lg tracking-wide">Smart<span className="text-primary">EHR</span></span>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
                <div className="text-xs text-muted uppercase font-bold px-4 mb-2">Menu</div>
                {currentLinks.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-md transition-all ${isActive ? 'bg-primary/20 text-primary' : 'text-muted hover:bg-white/5 hover:text-white'}`
                        }
                    >
                        <link.icon size={20} />
                        <span className="font-medium">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-white/10">
                <div className="bg-white/5 rounded-md p-4 mb-4">
                    <div className="text-sm font-medium text-white">{currentUser.name}</div>
                    <div className="text-xs text-primary capitalize">{currentUser.role} Account</div>
                </div>

                <button
                    onClick={() => window.location.href = '/'}
                    className="flex items-center gap-2 text-muted hover:text-accent w-full px-2 transition-colors"
                >
                    <LogOut size={18} />
                    <span>Switch Role</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
