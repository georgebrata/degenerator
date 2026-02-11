/**
 * About Page
 * Information about the company and mission
 */

import { Box, Container, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/Layout';

export const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <Container maxWidth="md" sx={{ py: 12 }}>
        <Typography variant="h2" gutterBottom>
          {t('landing.about.title')}
        </Typography>
        <Typography variant="body1" paragraph color="text.secondary">
          {t('landing.about.mission')}
        </Typography>
        <Typography variant="body1" paragraph color="text.secondary">
          {t('landing.about.vision')}
        </Typography>
        <Box mt={6}>
          <Typography variant="h4" gutterBottom>
            {t('landing.about.teamTitle')}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t('landing.about.teamDescription')}
          </Typography>
        </Box>
      </Container>
    </Layout>
  );
};
