/**
 * DashboardPage
 * Main dashboard with overview and quick actions
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid, Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CodeIcon from '@mui/icons-material/Code';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { Button, Card, Spinner, Alert } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchAnalysisHistory } from '../store/slices/analysisSlice';
import { signInWithGitHub, signInWithGitLab } from '../store/slices/authSlice';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user, loading: authLoading } = useAppSelector((state) => state.auth);
  const { analysisHistory, loading: analysisLoading } = useAppSelector((state) => state.analysis);

  useEffect(() => {
    if (user) {
      dispatch(fetchAnalysisHistory(user.id));
    }
  }, [user, dispatch]);

  if (authLoading) {
    return <Spinner center />;
  }

  if (!user) {
    return (
      <Box textAlign="center" py={8}>
        <CodeIcon sx={{ fontSize: 80, color: 'primary.main', mb: 3 }} />
        <Typography variant="h3" gutterBottom>
          {t('agents.dashboard.welcome')}
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          {t('agents.auth.authRequired')}
        </Typography>
        <Box display="flex" gap={2} justifyContent="center">
          <Button
            variant="primary"
            onClick={() => dispatch(signInWithGitHub())}
          >
            {t('agents.auth.signInGitHub')}
          </Button>
          <Button
            variant="secondary"
            onClick={() => dispatch(signInWithGitLab())}
          >
            {t('agents.auth.signInGitLab')}
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('agents.dashboard.welcome')}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        {t('agents.dashboard.subtitle')}
      </Typography>

      {/* Quick Actions */}
      <Grid container spacing={3} mb={6}>
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
              },
            }}
            onClick={() => navigate('/repositories')}
          >
            <CodeIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {t('agents.dashboard.selectRepo')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose a repository to analyze
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
              },
            }}
            onClick={() => navigate('/history')}
          >
            <HistoryIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {t('agents.history.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              View past analyses
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
              },
            }}
            onClick={() => navigate('/settings')}
          >
            <SettingsIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {t('agents.settings.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Configure preferences
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Analyses */}
      <Typography variant="h5" gutterBottom>
        {t('agents.dashboard.recentAnalyses')}
      </Typography>
      {analysisLoading ? (
        <Spinner center />
      ) : analysisHistory.length > 0 ? (
        <Grid container spacing={3}>
          {analysisHistory.slice(0, 3).map((analysis) => (
            <Grid item xs={12} md={4} key={analysis.id}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom noWrap>
                  {(analysis.inputData as { repositoryName?: string })?.repositoryName || 'Repository'}
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  {new Date(analysis.createdAt).toLocaleDateString()}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  fullWidth
                  onClick={() => navigate(`/preview/${analysis.id}`)}
                >
                  {t('agents.history.view')}
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Alert severity="info">
          {t('agents.history.empty')}
        </Alert>
      )}
    </Box>
  );
};
