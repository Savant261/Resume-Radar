import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import AppLayout from './components/layout/AppLayout';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
const PricingPage = () => <div className="p-8"><h2>PricingPage</h2></div>;
const DashboardPage = () => <div><h2>DashboardPage</h2></div>;
const ScreeningPage = () => <div><h2>ScreeningPage</h2></div>;
const CandidatePage = () => <div><h2>CandidatePage</h2></div>;
const BiasReportPage = () => <div><h2>BiasReportPage</h2></div>;
const TalentMapPage = () => <div><h2>TalentMapPage</h2></div>;
const ReportsPage = () => <div><h2>ReportsPage</h2></div>;
const SettingsPage = () => <div><h2>SettingsPage</h2></div>;

function OutletWrapper() {
  return <Outlet />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Full screen routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />

        {/* Public Routes with standard Navbar */}
        <Route element={<PublicLayout><OutletWrapper /></PublicLayout>}>
          <Route path="/pricing" element={<PricingPage />} />
        </Route>

        {/* Authenticated routes with Sidebar */}
        <Route element={<AppLayout><OutletWrapper /></AppLayout>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/screen" element={<ScreeningPage />} />
          <Route path="/candidate/:id" element={<CandidatePage />} />
          <Route path="/bias-report" element={<BiasReportPage />} />
          <Route path="/talent-map" element={<TalentMapPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
