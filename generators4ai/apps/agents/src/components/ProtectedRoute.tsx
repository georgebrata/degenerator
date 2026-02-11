/**
 * ProtectedRoute Component
 * Wrapper for routes that require authentication
 */

import { Navigate, Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import { useAppSelector } from '../hooks/useAppSelector';
import { Spinner } from '@generators4ai/ui';
import { DashboardLayout } from './DashboardLayout';

export const ProtectedRoute = () => {
  const { user, loading } = useAppSelector((state) => state.auth);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Spinner />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};
