import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import { Button, Card, Spinner } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchAnalysisHistory } from '../store/slices/analysisSlice';
import { signInWithTwitter, signInWithLinkedIn, signInWithInstagram } from '../store/slices/authSlice';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user, loading: authLoading } = useAppSelector((state) => state.auth);
  const { analysisHistory } = useAppSelector((state) => state.analysis);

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
        <PsychologyIcon sx={{ fontSize: 80, color: 'secondary.main', mb: 3 }} />
        <Typography variant="h3" gutterBottom>
          {t('soul.dashboard.welcome')}
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          {t('soul.auth.authRequired')}
        </Typography>
        <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
          <Button variant="primary" onClick={() => dispatch(signInWithTwitter())}>
            {t('soul.auth.signInTwitter')}
          </Button>
          <Button variant="secondary" onClick={() => dispatch(signInWithLinkedIn())}>
            {t('soul.auth.signInLinkedIn')}
          </Button>
          <Button variant="outlined" onClick={() => dispatch(signInWithInstagram())}>
            {t('soul.auth.signInInstagram')}
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('soul.dashboard.welcome')}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        {t('soul.dashboard.subtitle')}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card
            sx={{ p: 3, textAlign: 'center', cursor: 'pointer', '&:hover': { transform: 'translateY(-4px)' } }}
            onClick={() => navigate('/accounts')}
          >
            <ConnectWithoutContactIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {t('soul.dashboard.connectAccounts')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Link your social media accounts
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{ p: 3, textAlign: 'center', cursor: 'pointer', '&:hover': { transform: 'translateY(-4px)' } }}
            onClick={() => navigate('/analysis')}
          >
            <PsychologyIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Recent Analyses
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {analysisHistory.length} total analyses
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{ p: 3, textAlign: 'center', cursor: 'pointer', '&:hover': { transform: 'translateY(-4px)' } }}
            onClick={() => navigate('/privacy')}
          >
            <PrivacyTipIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {t('soul.privacy.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your data and privacy
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
