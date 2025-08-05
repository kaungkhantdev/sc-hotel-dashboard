import useAuth from '@/contexts/auth/useAuth';
import React from 'react';
import { Navigate, Outlet } from 'react-router';

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  console.log(isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};
