/**
 * Pricing Page
 * Pricing information and plans
 */

import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/Layout';
import { Button, Card } from '@generators4ai/ui';
import CheckIcon from '@mui/icons-material/Check';

export const PricingPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography variant="h2" textAlign="center" mb={2}>
          {t('landing.pricing.title')}
        </Typography>
        <Typography variant="h5" textAlign="center" color="text.secondary" mb={8}>
          {t('landing.pricing.subtitle')}
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {/* Free Plan */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 4,
                textAlign: 'center',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <Typography variant="h5" gutterBottom>
                {t('landing.pricing.freePlan')}
              </Typography>
              <Typography variant="h3" gutterBottom>
                $0
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                {t('landing.pricing.freeDescription')}
              </Typography>
              <Box mb={3}>
                {[
                  t('landing.pricing.feature1'),
                  t('landing.pricing.feature2'),
                  t('landing.pricing.feature3'),
                ].map((feature, index) => (
                  <Box key={index} display="flex" alignItems="center" justifyContent="center" mb={1}>
                    <CheckIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2">{feature}</Typography>
                  </Box>
                ))}
              </Box>
              <Button variant="outlined" fullWidth>
                {t('landing.pricing.getStarted')}
              </Button>
            </Card>
          </Grid>

          {/* Pro Plan */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 4,
                textAlign: 'center',
                border: 2,
                borderColor: 'primary.main',
                position: 'relative',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  bgcolor: 'primary.main',
                  px: 2,
                  py: 0.5,
                  borderRadius: 1,
                }}
              >
                <Typography variant="caption" fontWeight={600}>
                  {t('landing.pricing.popular')}
                </Typography>
              </Box>
              <Typography variant="h5" gutterBottom>
                {t('landing.pricing.proPlan')}
              </Typography>
              <Typography variant="h3" gutterBottom>
                $19
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                {t('landing.pricing.proDescription')}
              </Typography>
              <Box mb={3}>
                {[
                  t('landing.pricing.feature1'),
                  t('landing.pricing.feature2'),
                  t('landing.pricing.feature3'),
                  t('landing.pricing.feature4'),
                  t('landing.pricing.feature5'),
                ].map((feature, index) => (
                  <Box key={index} display="flex" alignItems="center" justifyContent="center" mb={1}>
                    <CheckIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2">{feature}</Typography>
                  </Box>
                ))}
              </Box>
              <Button variant="primary" fullWidth>
                {t('landing.pricing.getStarted')}
              </Button>
            </Card>
          </Grid>

          {/* Enterprise Plan */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 4,
                textAlign: 'center',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <Typography variant="h5" gutterBottom>
                {t('landing.pricing.enterprisePlan')}
              </Typography>
              <Typography variant="h3" gutterBottom>
                {t('landing.pricing.custom')}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                {t('landing.pricing.enterpriseDescription')}
              </Typography>
              <Box mb={3}>
                {[
                  t('landing.pricing.feature1'),
                  t('landing.pricing.feature2'),
                  t('landing.pricing.feature3'),
                  t('landing.pricing.feature4'),
                  t('landing.pricing.feature5'),
                  t('landing.pricing.feature6'),
                ].map((feature, index) => (
                  <Box key={index} display="flex" alignItems="center" justifyContent="center" mb={1}>
                    <CheckIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2">{feature}</Typography>
                  </Box>
                ))}
              </Box>
              <Button variant="outlined" fullWidth>
                {t('landing.pricing.contactUs')}
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};
