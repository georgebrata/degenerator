/**
 * Agents Page
 * Information about the Agents product
 */

import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/Layout';
import { Button, Card } from '@generators4ai/ui';
import CodeIcon from '@mui/icons-material/Code';
import DescriptionIcon from '@mui/icons-material/Description';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

export const AgentsPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0A0E1A 0%, #1A2035 100%)',
          pt: 12,
          pb: 8,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center">
            <CodeIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
            <Typography variant="h2" gutterBottom>
              {t('landing.agents.title')}
            </Typography>
            <Typography variant="h5" color="text.secondary" mb={4}>
              {t('landing.agents.subtitle')}
            </Typography>
            <Button
              variant="primary"
              size="large"
              onClick={() => window.location.href = 'https://agents.generators4ai.com'}
            >
              {t('landing.agents.getStarted')}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography variant="h3" textAlign="center" mb={8}>
          {t('landing.agents.howItWorks')}
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <CodeIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.agents.step1Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.agents.step1Description')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <DescriptionIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.agents.step2Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.agents.step2Description')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', p: 3 }}>
              <CloudDownloadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {t('landing.agents.step3Title')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.agents.step3Description')}
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};
