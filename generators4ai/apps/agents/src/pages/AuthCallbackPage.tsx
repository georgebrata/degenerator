/**
 * AuthCallbackPage
 * Handles OAuth callback and redirects
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { Spinner } from '@generators4ai/ui';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { initializeAuth } from '../store/slices/authSlice';

export const AuthCallbackPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Re-initialize auth to get the session
        await dispatch(initializeAuth()).unwrap();
        // Redirect to dashboard
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Auth callback error:', error);
        navigate('/', { replace: true });
      }
    };

    handleCallback();
  }, [dispatch, navigate]);

  return (
    <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="100vh">
      <Spinner />
      <Typography variant="body1" mt={2}>
        Completing sign in...
      </Typography>
    </Box>
  );
};
