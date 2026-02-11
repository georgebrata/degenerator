/**
 * Home Page
 * Landing page with hero section and features
 */

import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button, Card } from '@generators4ai/ui';
import CodeIcon from '@mui/icons-material/Code';
import PsychologyIcon from '@mui/icons-material/Psychology';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export const HomePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0A0E1A 0%, #1A2035 100%)',
          pt: 12,
          pb: 16,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography
              variant="h1"
              gutterBottom
              sx={{
                background: 'linear-gradient(135deg, #00D4FF 0%, #B042FF 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('landing.hero.title')}
            </Typography>
            <Typography variant="h5" color="text.secondary" mb={4}>
              {t('landing.hero.subtitle')}
            </Typography>
            <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
              <Button
                variant="primary"
                size="large"
                onClick={() => navigate('/agents')}
                startIcon={<CodeIcon />}
              >
                {t('landing.hero.tryAgents')}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/soul')}
                startIcon={<PsychologyIcon />}
              >
                {t('landing.hero.trySoul')}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography variant="h2" textAlign="center" mb={8}>
          {t('landing.features.title')}
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                textAlign: 'center',
                p: 4,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <Box mb={2}>
                <CodeIcon sx={{ fontSize: 64, color: 'primary.main' }} />
              </Box>
              <Typography variant="h5" gutterBottom>
                {t('landing.features.agentsTitle')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.features.agentsDescription')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                textAlign: 'center',
                p: 4,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <Box mb={2}>
                <PsychologyIcon sx={{ fontSize: 64, color: 'secondary.main' }} />
              </Box>
              <Typography variant="h5" gutterBottom>
                {t('landing.features.soulTitle')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.features.soulDescription')}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                textAlign: 'center',
                p: 4,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <Box mb={2}>
                <AutoAwesomeIcon sx={{ fontSize: 64, color: 'primary.main' }} />
              </Box>
              <Typography variant="h5" gutterBottom>
                {t('landing.features.aiPoweredTitle')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('landing.features.aiPoweredDescription')}
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1A2035 0%, #0A0E1A 100%)',
          py: 12,
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography variant="h3" gutterBottom>
              {t('landing.cta.title')}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={4}>
              {t('landing.cta.subtitle')}
            </Typography>
            <Button
              variant="primary"
              size="large"
              onClick={() => navigate('/agents')}
            >
              {t('landing.cta.button')}
            </Button>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
};
