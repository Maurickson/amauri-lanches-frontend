import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl font-medium text-gray-500">Verificando segurança...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redireciona para o login salvando a página que o cara queria acessar
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
