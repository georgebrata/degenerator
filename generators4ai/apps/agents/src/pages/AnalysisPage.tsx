/**
 * AnalysisPage
 * Repository analysis workflow with progress tracking
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Progress, Alert, Card } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { startAnalysis, clearCurrentAnalysis } from '../store/slices/analysisSlice';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';

export const AnalysisPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const { selectedRepository } = useAppSelector((state) => state.repository);
  const { currentAnalysis, loading, error, progress } = useAppSelector((state) => state.analysis);
  const [codeContent, setCodeContent] = useState<string>('');

  useEffect(() => {
    if (!selectedRepository) {
      navigate('/repositories');
    }
  }, [selectedRepository, navigate]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      dispatch(clearCurrentAnalysis());
    };
  }, [dispatch]);

  const handleStartAnalysis = async () => {
    if (!selectedRepository || !user) return;

    // In a real implementation, we would fetch the actual code content
    // For now, we'll use a placeholder
    const mockCodeContent = `// ${selectedRepository.name}\n// ${selectedRepository.description}\n// Language: ${selectedRepository.language}`;

    try {
      const result = await dispatch(
        startAnalysis({
          repository: selectedRepository,
          userId: user.id,
          codeContent: mockCodeContent,
        })
      ).unwrap();

      // Navigate to preview page
      navigate(`/preview/${result.id}`);
    } catch (err) {
      console.error('Analysis failed:', err);
    }
  };

  if (!selectedRepository) {
    return null;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('agents.analysis.title')}
      </Typography>

      <Card sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          {selectedRepository.fullName}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          {selectedRepository.description}
        </Typography>

        {!loading && !currentAnalysis && !error && (
          <Button
            variant="primary"
            size="large"
            onClick={handleStartAnalysis}
            fullWidth
          >
            {t('agents.repositories.analyze')}
          </Button>
        )}

        {loading && (
          <Box>
            <Typography variant="body1" mb={2}>
              {progress.stage}
            </Typography>
            <Progress value={progress.percentage} showLabel />
          </Box>
        )}

        {currentAnalysis && !loading && (
          <Box textAlign="center">
            <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              {t('agents.analysis.complete')}
            </Typography>
            <Button
              variant="primary"
              onClick={() => navigate(`/preview/${currentAnalysis.id}`)}
            >
              {t('agents.preview.title')}
            </Button>
          </Box>
        )}

        {error && (
          <Box>
            <Alert severity="error" title={t('agents.analysis.failed')}>
              {error}
            </Alert>
            <Box mt={2}>
              <Button
                variant="outlined"
                onClick={handleStartAnalysis}
                fullWidth
              >
                {t('agents.analysis.retry')}
              </Button>
            </Box>
          </Box>
        )}
      </Card>
    </Box>
  );
};
