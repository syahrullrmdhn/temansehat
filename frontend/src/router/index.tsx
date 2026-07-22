import React from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ElderlyLayout from '../components/layout/ElderlyLayout';
import CaregiverLayout from '../components/layout/CaregiverLayout';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ElderlyHomePage from '../pages/elderly/ElderlyHomePage';
import ElderlySchedulePage from '../pages/elderly/ElderlySchedulePage';
import ElderlyAppointmentsPage from '../pages/elderly/ElderlyAppointmentsPage';
import DashboardPage from '../pages/caregiver/DashboardPage';
import ManageMedicationsPage from '../pages/caregiver/ManageMedicationsPage';
import HistoryPage from '../pages/caregiver/HistoryPage';
import AppointmentsPage from '../pages/caregiver/AppointmentsPage';
import ManageProfilesPage from '../pages/caregiver/ManageProfilesPage';
import MedicalRecordsPage from '../pages/caregiver/MedicalRecordsPage';
import NotFoundPage from '../pages/NotFoundPage';
import LoadingSpinner from '../components/common/LoadingSpinner';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (user) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'elderly') return <Navigate to="/elderly" replace />;
  return <Navigate to="/caregiver" replace />;
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: '/register',
    element: (
      <PublicRoute>
        <RegisterPage />
      </PublicRoute>
    ),
  },
  {
    path: '/elderly',
    element: (
      <ProtectedRoute>
        <ElderlyLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <ElderlyHomePage /> },
      { path: 'schedule', element: <ElderlySchedulePage /> },
      { path: 'appointments', element: <ElderlyAppointmentsPage /> },
    ],
  },
  {
    path: '/caregiver',
    element: (
      <ProtectedRoute>
        <CaregiverLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'medications', element: <ManageMedicationsPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'appointments', element: <AppointmentsPage /> },
      { path: 'profiles', element: <ManageProfilesPage /> },
      { path: 'medical-records', element: <MedicalRecordsPage /> },
    ],
  },
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
