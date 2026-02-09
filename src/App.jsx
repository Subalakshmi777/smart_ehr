import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { EHRProvider } from './context/EHRContext';
import MainLayout from './components/Layout/MainLayout';
import LandingPage from './pages/LandingPage';
import UploadPage from './pages/Admin/UploadPage';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import PatientListPage from './pages/Doctor/PatientListPage';
import PatientDetailPage from './pages/Doctor/PatientDetailPage';
import PatientDashboard from './pages/Patient/PatientDashboard';
import SplashScreen from './components/Layout/SplashScreen';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <EHRProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Protected Routes wrapped in MainLayout */}
          <Route path="/admin" element={<MainLayout />}>
            <Route index element={<UploadPage />} />
            <Route path="upload" element={<UploadPage />} />
            <Route path="settings" element={<div className="p-10 text-2xl">Settings Placeholder</div>} />
          </Route>

          <Route path="/doctor" element={<MainLayout />}>
            <Route index element={<DoctorDashboard />} />
            <Route path="patients" element={<PatientListPage />} />
            <Route path="patients/:id" element={<PatientDetailPage />} />
            <Route path="schedule" element={<div className="p-10 text-2xl">Schedule Placeholder</div>} />
          </Route>

          <Route path="/patient" element={<MainLayout />}>
            <Route index element={<PatientDashboard />} />
            <Route path="records" element={<div className="p-10 text-2xl">Medical Records List Placeholder</div>} />
            <Route path="profile" element={<div className="p-10 text-2xl">Profile Placeholder</div>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </EHRProvider>
  );
}

export default App;
