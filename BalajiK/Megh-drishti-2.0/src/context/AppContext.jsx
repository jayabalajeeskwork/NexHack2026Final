import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  USER_PROFILE,
  ROAD_SEGMENTS,
  ALERTS_DATA,
  PENDING_VERIFICATIONS,
  SUBMITTED_VERIFICATIONS,
  MESH_NODES,
  SYSTEM_STATUS
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Auth state (Initialized as authenticated with Demo Officer for smooth SIH showcase)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('megh_user');
    return saved ? JSON.parse(saved) : USER_PROFILE;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('megh_auth') === 'true' || true; // true by default for frictionless demo
  });

  // Dynamic Operational Datasets
  const [roads, setRoads] = useState(ROAD_SEGMENTS);
  const [alerts, setAlerts] = useState(ALERTS_DATA);
  const [pendingVerifications, setPendingVerifications] = useState(PENDING_VERIFICATIONS);
  const [submittedVerifications, setSubmittedVerifications] = useState(SUBMITTED_VERIFICATIONS);
  const [meshNodes, setMeshNodes] = useState(MESH_NODES);
  const [systemStatus, setSystemStatus] = useState(SYSTEM_STATUS);

  // Mesh & Network Connectivity Simulation
  const [isInternetOnline, setIsInternetOnline] = useState(false); // Default to OFFLINE to highlight BLE Mesh differentiator
  const [meshRelayActive, setMeshRelayActive] = useState(false);
  const [lastMeshPacket, setLastMeshPacket] = useState(null);

  // Selected road for inspector
  const [selectedRoadId, setSelectedRoadId] = useState('NER-SK-NH10'); // Defaults to critical Sikkim corridor

  // Active Toast Notifications
  const [toasts, setToasts] = useState([
    {
      id: 1,
      title: 'MEGH-DRISHTI 2.0 System Ready',
      message: 'Sentinel-1 SAR & Weather Feeds operational for North Eastern Region.',
      type: 'info',
      time: 'Just now'
    }
  ]);

  const addToast = (title, message, type = 'info') => {
    const id = Date.now();
    const newToast = { id, title, message, type, time: 'Just now' };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
    setTimeout(() => {
      removeToast(id);
    }, 6000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email, password) => {
    const loggedUser = {
      ...USER_PROFILE,
      email: email || USER_PROFILE.email
    };
    setUser(loggedUser);
    setIsAuthenticated(true);
    localStorage.setItem('megh_auth', 'true');
    localStorage.setItem('megh_user', JSON.stringify(loggedUser));
    addToast('Authentication Verified', `Welcome back, ${loggedUser.name}`, 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('megh_auth');
    addToast('Session Ended', 'Logged out of Mission Control', 'info');
  };

  // Submit Field Verification Flow
  const handleFieldVerificationSubmit = (formData) => {
    const newRecord = {
      id: `VER-LOG-${Date.now().toString().slice(-4)}`,
      roadId: formData.roadId,
      roadName: formData.roadName || 'Verified Highway Corridor',
      inspectorName: formData.inspectorName || user.name,
      timestamp: new Date().toISOString(),
      timeAgo: 'Just now',
      coordinates: formData.coordinates || [27.0500, 88.4667],
      roadStatus: formData.roadStatus,
      severity: formData.severity,
      aiAccuracyRating: 'GROUND_TRUTH_VERIFIED',
      description: formData.description,
      photoUrl: formData.photoUrl || 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80',
      meshRelayed: !isInternetOnline,
      actionTaken: formData.actionTaken || 'Flagged for emergency highway diversion.'
    };

    setSubmittedVerifications((prev) => [newRecord, ...prev]);

    // Remove from pending if matching road
    setPendingVerifications((prev) => prev.filter((p) => p.roadId !== formData.roadId));

    // Update road segment status
    setRoads((prev) =>
      prev.map((r) => {
        if (r.id === formData.roadId) {
          return {
            ...r,
            lastUpdated: 'Just now (Field Verified)',
            factors: {
              ...r.factors,
              fieldReports: {
                value: `Verified: ${formData.roadStatus}`,
                score: formData.severity === 'CRITICAL' ? 95 : formData.severity === 'HIGH' ? 85 : 45,
                weight: '10%',
                status: 'Ground Truth Validated'
              }
            }
          };
        }
        return r;
      })
    );

    addToast(
      'Field Report Synchronized',
      `Ground truth for ${newRecord.roadName} logged successfully${!isInternetOnline ? ' via ESP32 BLE Mesh' : ''}.`,
      'success'
    );
  };

  // Broadcast Alert via Mesh Flow
  const broadcastMeshAlert = (alertId) => {
    setMeshRelayActive(true);
    const alert = alerts.find((a) => a.id === alertId);

    setTimeout(() => {
      setMeshRelayActive(false);
      setLastMeshPacket({
        alertId,
        roadName: alert ? alert.roadName : 'Corridor Alert',
        hops: 3,
        timestamp: new Date().toLocaleTimeString()
      });
      addToast(
        'BLE Mesh Broadcast Successful',
        `Dispatched alert packet across 8 ESP32 hill relays to offline field patrols.`,
        'success'
      );
    }, 1200);
  };

  // Toggle alert resolution
  const toggleAlertStatus = (alertId) => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id === alertId) {
          const newStatus = a.status === 'ACTIVE' ? 'RESOLVED' : 'ACTIVE';
          addToast(
            'Alert Status Updated',
            `Alert ${alertId} marked as ${newStatus}`,
            'info'
          );
          return { ...a, status: newStatus };
        }
        return a;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        roads,
        alerts,
        pendingVerifications,
        submittedVerifications,
        meshNodes,
        systemStatus,
        isInternetOnline,
        setIsInternetOnline,
        meshRelayActive,
        lastMeshPacket,
        selectedRoadId,
        setSelectedRoadId,
        toasts,
        addToast,
        removeToast,
        handleFieldVerificationSubmit,
        broadcastMeshAlert,
        toggleAlertStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
