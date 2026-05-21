import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminMenu } from '../pages/AdminMenu';
import { DigitalMenu } from '../pages/DigitalMenu';
import { Checkout } from '../pages/Checkout';
import { Success } from '../pages/Success';
import { KitchenPanel } from '../pages/KitchenPanel';
import { HistoryDashboard } from '../pages/HistoryDashboard';
import { Login } from '../pages/Login';
import { ProtectedRoute } from '../components/ProtectedRoute';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/menu" replace />} />
      <Route path="/admin" element={<ProtectedRoute><AdminMenu /></ProtectedRoute>} />
      <Route path="/menu" element={<DigitalMenu />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/sucesso" element={<Success />} />
      <Route path="/cozinha" element={<ProtectedRoute><KitchenPanel /></ProtectedRoute>} />
      <Route path="/historico" element={<ProtectedRoute><HistoryDashboard /></ProtectedRoute>} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
