import React, { lazy, Suspense } from 'react';
import { Route, Routes as RouterRoutes, Navigate, useLocation } from 'react-router';
import Loading from '@/components/common/Loading';
import AuthLayout from '@/layouts/AuthLayout';
import MainLayout from '@/layouts/MainLayout';

// Lazy-loaded pages
// const Home = lazy(() => import('../pages/Home'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Register = lazy(() => import('../pages/authentication/Register'));
const Login = lazy(() => import('../pages/authentication/Login'));
const ForgotPassword = lazy(() => import('../pages/authentication/ForgotPassword'));
const NewPassword = lazy(() => import('../pages/authentication/NewPassword'));
const Staff = lazy(() => import('../pages/staff-management/Staff'));
const StaffDetail = lazy(() => import('../pages/staff-management/StaffDetail'));
const Role = lazy(() => import('../pages/staff-management/Role'));
const RoleDetail = lazy(() => import('../pages/staff-management/RoleDetail'));
const Permission = lazy(() => import('../pages/staff-management/Permission'));
const Setting = lazy(() => import('../pages/Setting'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Editor = lazy(() => import('../pages/play-ground/Editor'));
const Examples = lazy(() => import('../pages/play-ground/Examples'));

const LayoutWrapper = ({ children }: { children: React.ReactNode}) => {
  const location = useLocation();

  const authRoutes = ['/login', '/register', '/forgot-password', '/new-password'];
  const isAuthRoute = authRoutes.includes(location.pathname);

  if (isAuthRoute) {
    console.log('Auth route detected:', location.pathname);
    return <AuthLayout>{children}</AuthLayout>
  }
  
  return <MainLayout>{children}</MainLayout>

}

export const Routes: React.FC = () => {
  return (
    <LayoutWrapper>
      <Suspense fallback={<Loading />}>
        <RouterRoutes>
          {/* <Route element={<AuthRestrictRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route> */}

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/new-password" element={<NewPassword />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/staff-management" element={<Staff />} />
            <Route path="/role" element={<Role />} />
            <Route path="/role-detail" element={<RoleDetail />} />
            <Route path="/permission" element={<Permission />} />
            <Route path="/staff-detail" element={<StaffDetail />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/examples" element={<Examples />} />
          
          {/* <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Route> */}
          
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </Suspense>
    </LayoutWrapper>
   
  );
};