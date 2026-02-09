import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Stethoscope, User, ArrowRight } from 'lucide-react';
import { useEHR } from '../context/EHRContext';

const LandingPage = () => {
    const { loginAs } = useEHR();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        loginAs(role);
        navigate(`/${role}`);
    };

    const RoleCard = ({ role, icon: Icon, title, description, color }) => (
        <div
            onClick={() => handleLogin(role)}
            className="role-card group"
        >
            <div className={`role-icon-box ${color}`}>
                <Icon size={32} className="text-white" />
            </div>
            <h3 className="card-title">{title}</h3>
            <p className="card-desc">{description}</p>
            <div className="card-action">
                <span>Enter Portal</span>
                <ArrowRight size={18} />
            </div>
        </div>
    );

    return (
        <div className="landing-page bg-bg-dark">
            {/* Background Elements */}
            <div className="landing-background">
                <div className="orb-primary" />
                <div className="orb-secondary" />
            </div>

            <div className="hero-section">
                <div className="badge animate-fade-in">
                    Next-Gen Healthcare Logic System
                </div>
                <h1 className="hero-title">
                    Smart EHR
                </h1>
                <p className="hero-desc">
                    AI-Powered Medical Record Digitization & Clinical Decision Support Simulation.
                    Select your role to begin the experience.
                </p>
            </div>

            <div className="role-grid">
                <RoleCard
                    role="admin"
                    icon={Shield}
                    title="Admin"
                    description="Digitize records, manage patient data, and oversee system operations."
                    color="gradient-blue"
                />
                <RoleCard
                    role="doctor"
                    icon={Stethoscope}
                    title="Doctor"
                    description="Review patient history, verify AI insights, and make clinical decisions."
                    color="gradient-green"
                />
                <RoleCard
                    role="patient"
                    icon={User}
                    title="Patient"
                    description="Access your complete medical history and view personalized health insights."
                    color="gradient-purple"
                />
            </div>

            <div className="mt-16 text-muted text-sm text-center">
                Simulation Mode • No Real Data Stored • Frontend Logic Only
            </div>
        </div>
    );
};

export default LandingPage;
