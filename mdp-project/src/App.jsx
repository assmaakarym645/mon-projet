import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Accueil from './pages/Accueil';
import Login from './pages/Login';
import Register from "./pages/Register";
import Home from './pages/Home';
import SysInfo from './pages/SysInfo';
import Serveurs from './pages/Serveurs';
import SysReseaux from './pages/SysReseaux';
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Accueil />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register"element={<Register />}/>
          {/* Protected routes */}
<Route
  path="/home"
  element={
    <AdminRoute>
      <Home />
    </AdminRoute>
  }
/>       

 <Route
            path="/systemes-information"
            element={
              <AdminRoute>
                <SysInfo />
              </AdminRoute>
            }
          />
          <Route
            path="/serveurs"
            element={
              <AdminRoute>
                <Serveurs />
              </AdminRoute>
            }
          />
  <Route
            path="/systemes-reseaux"
            element={
              <AdminRoute>
                <SysReseaux />
              </AdminRoute>
            }
          />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
