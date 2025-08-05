import useAuth from '@/contexts/auth/useAuth';
import React from 'react';
import { Navigate, Outlet } from 'react-router';

export const AuthenticationRestrictRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
};
