/**
 * Soul Page
 * Information about the Soul product
 */

import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/Layout';
import { Button, Card } from '@generators4ai/ui';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import InsightsIcon from '@mui/icons-material/Insights';
import DownloadIcon from '@mui/icons-material/Download';

export const SoulPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1A2035 0%, #2A1045 100%)',
          pt: 12,
          pb: 8,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center">
            <PsychologyIcon sx={{ fontSize: 80, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h2" gutterBottom>
              {t('landing.soul.title')}
            </Typography>
            <Typography variant="h5" color="text.secondary" mb={4}>
              {t('landing.soul.subtitle')}
            </Typography>
            <Button
              variant="secondary"
              size="large"
              onClick={() => window.location.href = 'https://soul.generators4ai.com'}
            >
              {t('landing.soul.getStarted')}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography variant="h3" textAlign="center" mb={8}>
          {t('landing.soul.howItWorks')}
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <ConnectWithoutContactIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.soul.step1Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.soul.step1Description')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <InsightsIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.soul.step2Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.soul.step2Description')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <DownloadIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.soul.step3Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.soul.step3Description')}
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};
