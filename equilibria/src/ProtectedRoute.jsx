import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    // Si no hay usuario, redirigir a la página de login
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;