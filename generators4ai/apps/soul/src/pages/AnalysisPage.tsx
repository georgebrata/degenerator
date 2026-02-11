import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Progress, Alert, Card } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { startAnalysis } from '../store/slices/analysisSlice';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export const AnalysisPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const { posts, connectedAccounts } = useAppSelector((state) => state.accounts);
  const { currentAnalysis, loading, error, progress } = useAppSelector((state) => state.analysis);

  const handleStartAnalysis = async () => {
    if (!user || posts.length === 0) return;

    try {
      const result = await dispatch(startAnalysis({ posts, userId: user.id })).unwrap();
      navigate(`/preview/${result.id}`);
    } catch (err) {
      console.error('Analysis failed:', err);
    }
  };

  const connectedCount = connectedAccounts.filter((a) => a.connected).length;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('soul.analysis.title')}
      </Typography>

      <Card sx={{ p: 4, mb: 4 }}>
        {connectedCount === 0 ? (
          <Box textAlign="center">
            <Typography variant="body1" color="text.secondary" mb={3}>
              Please connect at least one social media account to start analysis
            </Typography>
            <Button variant="primary" onClick={() => navigate('/accounts')}>
              Connect Accounts
            </Button>
          </Box>
        ) : !loading && !currentAnalysis && !error ? (
          <Box>
            <Typography variant="body1" mb={2}>
              {t('soul.analysis.stats.postsAnalyzed')}: {posts.length}
            </Typography>
            <Typography variant="body1" mb={3}>
              {t('soul.analysis.stats.platforms')}: {connectedCount}
            </Typography>
            <Button
              variant="primary"
              size="large"
              onClick={handleStartAnalysis}
              fullWidth
              disabled={posts.length === 0}
            >
              Analyze My Personality
            </Button>
          </Box>
        ) : loading ? (
          <Box>
            <Typography variant="body1" mb={2}>
              {progress.stage}
            </Typography>
            <Progress value={progress.percentage} showLabel />
          </Box>
        ) : currentAnalysis ? (
          <Box textAlign="center">
            <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              {t('soul.analysis.complete')}
            </Typography>
            <Button
              variant="primary"
              onClick={() => navigate(`/preview/${currentAnalysis.id}`)}
            >
              View Soul Document
            </Button>
          </Box>
        ) : null}

        {error && (
          <Alert severity="error" title={t('soul.analysis.failed')}>
            {error}
          </Alert>
        )}
      </Card>
    </Box>
  );
};
