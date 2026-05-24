import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a1628' }}>
      <div style={{ color: '#a8d4f5', fontSize: 18 }}>⏳ Chargement...</div>
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
