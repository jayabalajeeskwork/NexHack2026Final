import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RiskMap from './pages/RiskMap';
import RoadDetails from './pages/RoadDetails';
import Alerts from './pages/Alerts';
import FieldVerification from './pages/FieldVerification';
import OfflineMesh from './pages/OfflineMesh';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { useApp } from './context/AppContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Main Mission Control Layout Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="map" element={<RiskMap />} />
        <Route path="roads" element={<RoadDetails />} />
        <Route path="roads/:id" element={<RoadDetails />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="verification" element={<FieldVerification />} />
        <Route path="field" element={<FieldVerification />} />
        <Route path="mesh" element={<OfflineMesh />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
